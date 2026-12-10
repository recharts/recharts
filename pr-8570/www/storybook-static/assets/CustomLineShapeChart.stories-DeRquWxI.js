import{R as t}from"./iframe-DTXXVZs5.js";import{R as D,l as s}from"./zIndexSlice-DtenBKRE.js";import{L as v}from"./LineChartArgs-CRL72UCl.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-B9EqRwYS.js";import{C as M}from"./CartesianGrid-CF9oO_AD.js";import{X as $}from"./XAxis-BPNFWFdg.js";import{Y as I}from"./YAxis-DMMkOgu2.js";import{L as O}from"./Legend-CunvtY1b.js";import{T as W}from"./Tooltip-ZzRQlm--.js";import{L as f}from"./Line-DM0XoKW0.js";import{C as X}from"./Curve-B92eeAJp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_wNRds0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-nYxJWCKn.js";import"./index-CnnZDVMD.js";import"./index-DGXyp3r_.js";import"./RechartsWrapper-D-oC1LKe.js";import"./axisSelectors-HTthLoVv.js";import"./polarAxisSelectors-BQT7u7iR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BbJ3KrNw.js";import"./index-CJo8P_Ps.js";import"./renderedTicksSlice-C0NYYfic.js";import"./index-Dvk_R3V3.js";import"./fillDefinitions-CAYQbN16.js";import"./CartesianChart-5mNcY8p9.js";import"./chartDataContext-DRnnwpaG.js";import"./CategoricalChart-CCz_6zXM.js";import"./CartesianAxis-CemvWmIW.js";import"./tags-1ets24TJ.js";import"./Layer-DYVSIZ4I.js";import"./Text-BTHZrmRO.js";import"./ZIndexLayer-gdXZQ3uN.js";import"./Label-BRgEE09r.js";import"./types-aWZjAJD2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B2FsKvdS.js";import"./symbol-C5tqcwJH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-BusTovL3.js";import"./Cross-BoZsrUb3.js";import"./Rectangle-BIEpiE-5.js";import"./util-Dxo8gN5i.js";import"./Sector-VYjTD95R.js";import"./getRadiusAndStrokeWidthFromDot-DaElFqY3.js";import"./dataEntryStyles-CgBOyT8U.js";import"./ActivePoints-D6CAMZKW.js";import"./Dot-DrmPf7UF.js";import"./activeStyles-v0sRiY2B.js";import"./ErrorBarContext-CzC3QpmA.js";import"./SetGraphicalItem-xbbilDpp.js";import"./ActiveShapeUtils-DMDHIkz1.js";import"./useEffectiveDataKey-Cxw6D_sg.js";import"./step-a5WkizbO.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(E=(x=p.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{p as CustomLineShapeChart,qt as __namedExportsOrder,Nt as default};
