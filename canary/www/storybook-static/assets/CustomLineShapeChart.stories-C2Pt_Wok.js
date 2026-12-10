import{R as t}from"./iframe-eiwuS-G-.js";import{R as D,l as s}from"./zIndexSlice-K8lktIyL.js";import{L as v}from"./LineChartArgs-CRL72UCl.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BW5I2Zt6.js";import{C as M}from"./CartesianGrid-Csd4xDms.js";import{X as $}from"./XAxis-COBp0ta6.js";import{Y as I}from"./YAxis-CS62Ub-o.js";import{L as O}from"./Legend-RxDW_iEB.js";import{T as W}from"./Tooltip-CEIJh3xH.js";import{L as f}from"./Line-vnM4xQ6x.js";import{C as X}from"./Curve-1JPyLtxM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-wVhCKWfN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-fvDXqqBA.js";import"./index-Dpg0ZOZM.js";import"./index-DHPzZhU4.js";import"./RechartsWrapper-CtOKEOJo.js";import"./axisSelectors-DNvo85Bi.js";import"./polarAxisSelectors-CeD5BhBM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VDn1qscx.js";import"./index-D9cfwfgp.js";import"./renderedTicksSlice-DI5saaH-.js";import"./index-Ban1bYjp.js";import"./fillDefinitions-DmfJlNrY.js";import"./CartesianChart-DHFKT9fu.js";import"./chartDataContext-Z71RI9p3.js";import"./CategoricalChart-COQgXCrX.js";import"./CartesianAxis-Baknzsjc.js";import"./tags-1ets24TJ.js";import"./Layer-BJNg3O-f.js";import"./Text-DszJS5uA.js";import"./ZIndexLayer-B1R2P-kc.js";import"./Label-DE370Fx0.js";import"./types-CgxT86NL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-5PpEwMt7.js";import"./symbol-DAYgarYJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-DtrrQbeZ.js";import"./Cross-CQBBNn7y.js";import"./Rectangle-Ch1UwM-V.js";import"./util-Dxo8gN5i.js";import"./Sector-CVrWVnZV.js";import"./getRadiusAndStrokeWidthFromDot-1S2dA438.js";import"./dataEntryStyles-DOdTyVM5.js";import"./ActivePoints-904shHIT.js";import"./Dot-Dh68BpQZ.js";import"./activeStyles-DWfgxWxH.js";import"./ErrorBarContext-BADiBCbY.js";import"./SetGraphicalItem-BQJTn6Ww.js";import"./ActiveShapeUtils-BV0geR-4.js";import"./useEffectiveDataKey-DWX8YxUr.js";import"./step-CvTWWDZp.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
