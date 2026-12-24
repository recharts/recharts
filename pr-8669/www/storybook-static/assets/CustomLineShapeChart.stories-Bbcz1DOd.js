import{R as t}from"./iframe-CwsNxmqp.js";import{R as D,l as s}from"./zIndexSlice-Bet5-533.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-C9PfklcN.js";import{C as M}from"./CartesianGrid-DSYA_SjM.js";import{X as $}from"./XAxis-kKshXMy2.js";import{Y as I}from"./YAxis-DhwDMNAF.js";import{L as O}from"./Legend-B4b-8Ey9.js";import{T as W}from"./Tooltip-BFMwN2Vy.js";import{L as f}from"./Line-WIBNnRXe.js";import{C as X}from"./Curve-DWqCfJ8H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BEGYkCFm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CSX9O_lf.js";import"./index-CW9TbRYx.js";import"./index-DCwtMkIS.js";import"./RechartsWrapper-DJ0P2tTj.js";import"./axisSelectors-Bu-3ZX6A.js";import"./polarAxisSelectors-D_4dMlMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DUGRH3z5.js";import"./index-DnvgSXjb.js";import"./renderedTicksSlice-D9foTX8b.js";import"./index-CCwEp19N.js";import"./fillDefinitions-BdDgrdoh.js";import"./CartesianChart-CUWXOcvB.js";import"./chartDataContext-qPuo3vAH.js";import"./CategoricalChart-BXXl57wF.js";import"./CartesianAxis-Do7B4yow.js";import"./tags-1ets24TJ.js";import"./Layer-Bg0vYxu6.js";import"./Text-DGU9orW5.js";import"./ZIndexLayer-Dy_CANhi.js";import"./Label-DMOA6Iyl.js";import"./types-D6UJqyje.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CqTf_PmT.js";import"./symbol-XPWVkGlk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-B4HEqzid.js";import"./Cross-mqDenWkb.js";import"./Rectangle-Ocv3yJmM.js";import"./util-Dxo8gN5i.js";import"./Sector-TrTkAVq1.js";import"./useIsDotOffScreen-vBqfqfug.js";import"./dataEntryStyles-z69TdEBw.js";import"./ActivePoints-adm9R9Wu.js";import"./Dot-BW7UQRIy.js";import"./activeStyles-C1bgIfGu.js";import"./ErrorBarContext-CXxAPTUO.js";import"./SetGraphicalItem-DaKZDFzT.js";import"./ActiveShapeUtils-Rw7S46wD.js";import"./useEffectiveDataKey-D4zvs68Z.js";import"./step-BZ3SiQKt.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
