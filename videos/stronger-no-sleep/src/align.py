"""Mots minutés de chaque piste (faster-whisper) -> audio/words.json"""
import json,glob,os,sys,subprocess,numpy as np
from faster_whisper import WhisperModel
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','audio');m=WhisperModel(sys.argv[1],device='cpu',compute_type='int8',cpu_threads=4,num_workers=1);o={}
for f in sorted(glob.glob(A+'/*.mp3')):
    s,_=m.transcribe(np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-']),np.float32),beam_size=1,word_timestamps=True,language='en',condition_on_previous_text=False);o[os.path.basename(f)[:-4]]=[[w.word.strip(),round(w.start,3),round(w.end,3)] for x in s for w in x.words]
json.dump(o,open(A+'/words.json','w'))
for k,v in o.items():print(k,len(v),' '.join(w[0] for w in v) if len(v)<80 else ' '.join(w[0] for w in v))
