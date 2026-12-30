import{R as t}from"./iframe-DjEsjjeD.js";import{R as D,m as p}from"./zIndexSlice-BUN22SHM.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-v36snEgY.js";import{C as M}from"./CartesianGrid-xtCQUxNa.js";import{X as $}from"./XAxis-DrBOxCES.js";import{Y as I}from"./YAxis-DrwgToh-.js";import{L as O}from"./Legend-Dx1ItXHM.js";import{T as W}from"./Tooltip-BnVk7Fac.js";import{L as f}from"./Line-D6l8Vsa3.js";import{C as X}from"./Curve-DcCRvgZc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-By7U30fT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGkSKs_N.js";import"./index-51nmizKt.js";import"./index-CJ4Ofh12.js";import"./RechartsWrapper-BmoaZIPh.js";import"./axisSelectors-DX_YMat_.js";import"./viewport-D0pbKgUB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CMN38QhF.js";import"./index-C2lj20R4.js";import"./renderedTicksSlice-D8hDfe74.js";import"./index-_eoJPofn.js";import"./fillDefinitions-1_vbh9cH.js";import"./CartesianChart-QXeQMyHb.js";import"./chartDataContext-C8ZKTd_y.js";import"./CategoricalChart-fvQthSBq.js";import"./getTicks-BLh4-UMa.js";import"./Text-C7USCPSF.js";import"./ZIndexLayer-DEaP-Hlr.js";import"./CartesianAxis-DNSV1HQW.js";import"./tags-1ets24TJ.js";import"./Layer-CmKqPBI7.js";import"./Label-CpPUBAdY.js";import"./types-DkM8krWp.js";import"./zoomAnimationRegistry-ClUZOoCR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BAgpewd6.js";import"./symbol-CbTAEUJ6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-DtKP4ECr.js";import"./Cross-BPDzYbfT.js";import"./Rectangle-yNf9xGmb.js";import"./util-Dxo8gN5i.js";import"./Sector-C5Aspu1i.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-TjUZ-xNO.js";import"./ActivePoints-DEAgRwdT.js";import"./Dot-qud5kmFy.js";import"./activeStyles-BEBYnh03.js";import"./ErrorBarContext-DHqaMNb9.js";import"./SetGraphicalItem-DnX7t-On.js";import"./useIsDotOffScreen-Cvzg9KLS.js";import"./ActiveShapeUtils-C_VGqoip.js";import"./useEffectiveDataKey-V_O3tiSR.js";import"./step-P2GXuoDd.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=l=>{const{tick:i,tickInterval:h=30,...c}=l,{points:m}=c,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],e=m[a];if(r!=null&&e!=null&&p(r.x)&&p(r.y)&&p(e.x)&&p(e.y)){let o=Math.abs(r.x-e.x);const g=(e.x-r.x)/o,u=(e.y-r.y)/o,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(o/h-1)),R=o/P;let n=h/2,{x:y,y:C}=r;for(;o-n>0;)o-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},i)),n=R}}return t.createElement("g",{style:{color:c.stroke}},t.createElement(X,{...c}),d)},s={render:l=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...l},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:i=>t.createElement(k,{...i,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:i=>t.createElement(k,{...i,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height="100%">
        <LineChart {...args}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
          <Tooltip cursor={{
          stroke: 'gold',
          strokeWidth: 2
        }} defaultIndex={3} />
          <Line type="linear" dataKey="pv" stroke="#8884d8" activeDot={{
          r: 8
        }} shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<circle r={5} fill="currentColor" />} />} />
          <Line type="linear" dataKey="uv" stroke="#82ca9d" shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<rect x={-5} y={-5} width={10} height={10} fill="currentColor" />} />} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    width: 500,
    height: 300,
    data: pageData,
    margin: {
      top: 5,
      right: 30,
      left: 20,
      bottom: 5
    }
  }
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{s as CustomLineShapeChart,Jt as __namedExportsOrder,Ht as default};
