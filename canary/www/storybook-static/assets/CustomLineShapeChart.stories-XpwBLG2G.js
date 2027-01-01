import{R as t}from"./iframe-CAXHLAnR.js";import{R as D,m as p}from"./zIndexSlice-MJi458UF.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-nu3llyxp.js";import{C as M}from"./CartesianGrid-H0EUhdRD.js";import{X as $}from"./XAxis-DzR4dUHn.js";import{Y as I}from"./YAxis-BOgN42CP.js";import{L as O}from"./Legend-WeM-jlTV.js";import{T as W}from"./Tooltip-BxGTwNzG.js";import{L as f}from"./Line-CUhVYrXG.js";import{C as X}from"./Curve-B1Ncs7nQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeeDkjTw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DhGvsB6V.js";import"./index-BavGT3tO.js";import"./index-CzklEebF.js";import"./RechartsWrapper-C9WTjUsq.js";import"./axisSelectors-DCSXtLVW.js";import"./viewport-Brz1_Wtm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DTB358v6.js";import"./index-Vwc1S0ww.js";import"./renderedTicksSlice-2x1vLsg8.js";import"./index-b9AlV5AV.js";import"./fillDefinitions-CdA5GSSD.js";import"./CartesianChart-BpPt5egd.js";import"./chartDataContext-CJQO9LKg.js";import"./CategoricalChart-CC0x8QhB.js";import"./getTicks-Di59i6-O.js";import"./Text-C2IaCBDk.js";import"./ZIndexLayer-DLGez4wj.js";import"./CartesianAxis-DNQHELfX.js";import"./tags-1ets24TJ.js";import"./Layer-C2pGoH1E.js";import"./Label-OIR7H3cA.js";import"./types-IXvhTxbk.js";import"./zoomAnimationRegistry-CeJPIjrG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CUsC7u_O.js";import"./symbol-BbGE7LWY.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-CTKUVdI3.js";import"./Cross-B_JZ84Nn.js";import"./Rectangle-DhhHGiLD.js";import"./util-Dxo8gN5i.js";import"./Sector-CFJ2onLy.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BFNkFS5z.js";import"./ActivePoints-CBeZPoQd.js";import"./Dot-CCO5tm9r.js";import"./activeStyles-C_XZtyyM.js";import"./ErrorBarContext-DKoOGZ91.js";import"./SetGraphicalItem-D9UKuU_A.js";import"./useIsDotOffScreen-CcqQBvvO.js";import"./ActiveShapeUtils-BvV1ywGn.js";import"./useEffectiveDataKey-DYBicL4V.js";import"./step-CzS52J2q.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=l=>{const{tick:i,tickInterval:h=30,...c}=l,{points:m}=c,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],e=m[a];if(r!=null&&e!=null&&p(r.x)&&p(r.y)&&p(e.x)&&p(e.y)){let o=Math.abs(r.x-e.x);const g=(e.x-r.x)/o,u=(e.y-r.y)/o,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(o/h-1)),R=o/P;let n=h/2,{x:y,y:C}=r;for(;o-n>0;)o-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},i)),n=R}}return t.createElement("g",{style:{color:c.stroke}},t.createElement(X,{...c}),d)},s={render:l=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...l},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:i=>t.createElement(k,{...i,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:i=>t.createElement(k,{...i,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
