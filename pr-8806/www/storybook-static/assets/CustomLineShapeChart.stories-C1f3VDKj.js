import{R as t}from"./iframe-Cvb-7qmV.js";import{R as D,l as p}from"./zIndexSlice-5C_LEdbX.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BCjzlcae.js";import{C as M}from"./CartesianGrid-B5rbAsvs.js";import{X as $}from"./XAxis-D3zxez8J.js";import{Y as I}from"./YAxis-CFsgkZps.js";import{L as O}from"./Legend-DphZAXuk.js";import{T as W}from"./Tooltip-DQFSyo0T.js";import{L as f}from"./Line-CpZDxvTG.js";import{C as X}from"./Curve-CZsStuno.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B1H2il2N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sqfWwUEV.js";import"./index-BcnPUqUK.js";import"./index-BdgYbvtw.js";import"./RechartsWrapper-CgJnzxEa.js";import"./axisSelectors-ClBiNkeQ.js";import"./viewport-Pifz1nkw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BdWepkKW.js";import"./index-BmcFgcvE.js";import"./renderedTicksSlice-CFwhKV3Q.js";import"./index-9vcxrw3z.js";import"./fillDefinitions-Cwkhc3dw.js";import"./CartesianChart-BD4PIoFF.js";import"./chartDataContext-faYvzpBu.js";import"./CategoricalChart-DPCeU0Bt.js";import"./getTicks-DVTZ12z2.js";import"./Text-BEyNjL1l.js";import"./ZIndexLayer-CUVWB4SS.js";import"./CartesianAxis-CUkEc8pA.js";import"./tags-1ets24TJ.js";import"./Layer-B96gTxtW.js";import"./Label-4jteheQD.js";import"./types-BzGiUGqG.js";import"./zoomAnimationRegistry-BgGeg-EW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CUYWH5BT.js";import"./symbol-Dx197Z3K.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-DcVKBMHE.js";import"./Cross-DlQMn70t.js";import"./Rectangle-UcuHrf-k.js";import"./util-Dxo8gN5i.js";import"./Sector-DDH7XZfN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-vh27zNGZ.js";import"./ActivePoints-Br2Cr6L9.js";import"./Dot-sxtp_11h.js";import"./activeStyles-CziqO8X6.js";import"./ErrorBarContext-Bbwc4Ati.js";import"./SetGraphicalItem-5Mgj02sM.js";import"./useIsDotOffScreen-DAqXRj28.js";import"./ActiveShapeUtils-DkaIF8Tc.js";import"./useEffectiveDataKey-CfnHfOlZ.js";import"./step-DFsV82JI.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let i=1,S=m.length;i<S;++i){let b=0;const r=m[i-1],a=m[i];if(p(r.x)&&p(r.y)&&p(a.x)&&p(a.y)){let e=Math.abs(r.x-a.x);const g=(a.x-r.x)/e,u=(a.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${i}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
