import{R as t}from"./iframe-Dgn5DCJH.js";import{R as D,l as p}from"./zIndexSlice-QqS8Z36Y.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CPCI_Ef5.js";import{C as M}from"./CartesianGrid-Cdw1jjGb.js";import{X as $}from"./XAxis-CfRLXq_w.js";import{Y as I}from"./YAxis-ZWcbrHis.js";import{L as O}from"./Legend-C4yIWY8I.js";import{T as W}from"./Tooltip-BjtAKiQH.js";import{L as f}from"./Line-C-e1Y-MZ.js";import{C as X}from"./Curve-CCiI2tFT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeXaPGxs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7nXmpXI.js";import"./index-CqO9CyqD.js";import"./index-DTNA8n4w.js";import"./RechartsWrapper-CEkfW5RD.js";import"./axisSelectors-B9bhl8ee.js";import"./polarAxisSelectors-C7bpG1p9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJ66e0tx.js";import"./index-Dac3IUzf.js";import"./renderedTicksSlice-IsYz7uTL.js";import"./index-Ce3lO8U-.js";import"./fillDefinitions-CHnWZbRz.js";import"./CartesianChart-B85Ek9nY.js";import"./chartDataContext-D2GTyuwe.js";import"./CategoricalChart-Cuyj_b8v.js";import"./CartesianAxis-BhlMQfNl.js";import"./tags-1ets24TJ.js";import"./Layer-CZaJJLMf.js";import"./Text-CMQp06--.js";import"./ZIndexLayer-ByUQiM3v.js";import"./Label-Cmtn2BVM.js";import"./types-BOPncRt_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BtHEm_In.js";import"./symbol-CYjg7WF2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-B6YM9eS-.js";import"./Cross-CzYRErCB.js";import"./Rectangle-eCEJdfFx.js";import"./util-Dxo8gN5i.js";import"./Sector-DixP5hRE.js";import"./once-Cymp7K-m.js";import"./zoomAnimationRegistry-DB7n3xZ3.js";import"./dataEntryStyles-CpiJPW2R.js";import"./ActivePoints-D37-7lx7.js";import"./Dot-DphKXAm8.js";import"./activeStyles-BybyUknK.js";import"./ErrorBarContext-BQT3zfSk.js";import"./SetGraphicalItem-BAic15dH.js";import"./useIsDotOffScreen-BjN8S2dC.js";import"./ActiveShapeUtils-BXoyLVpv.js";import"./useEffectiveDataKey-Cv0VucTn.js";import"./step-D3w8or4a.js";const zt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Ht=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{s as CustomLineShapeChart,Ht as __namedExportsOrder,zt as default};
