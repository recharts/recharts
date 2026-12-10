import{R as t}from"./iframe-DpOk1uds.js";import{R as D,l as s}from"./zIndexSlice-DfFZSuZ3.js";import{L as v}from"./LineChartArgs-CRL72UCl.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-BQSI6gbZ.js";import{C as M}from"./CartesianGrid-DAVR5GWw.js";import{X as $}from"./XAxis-B4h1fUQb.js";import{Y as I}from"./YAxis-CHbjJZdP.js";import{L as O}from"./Legend-b_tn0uLJ.js";import{T as W}from"./Tooltip-CB29FzWT.js";import{L as f}from"./Line-DgIehnkI.js";import{C as X}from"./Curve-T1eAvDsE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPKLeAfk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DaKARlXo.js";import"./index-dchfph7W.js";import"./index-QJBFeUJA.js";import"./RechartsWrapper-Bg0lOnn9.js";import"./axisSelectors-CwjGIVdp.js";import"./polarAxisSelectors-C3pXNYe3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D8uuI8CH.js";import"./index-Dh9UWSjL.js";import"./renderedTicksSlice-BCXgF-Xm.js";import"./index-CkqLOhor.js";import"./fillDefinitions-Cw_ce5HI.js";import"./CartesianChart-uevzGr_y.js";import"./chartDataContext-BZW64Ujk.js";import"./CategoricalChart-VUpH8vDm.js";import"./CartesianAxis-DqFPhETo.js";import"./tags-1ets24TJ.js";import"./Layer-Bxtcgvwy.js";import"./Text-CPk6yvrQ.js";import"./ZIndexLayer-C2x6ttZZ.js";import"./Label-CFwP1wSj.js";import"./types-DWibARJ5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Cx-qYfjg.js";import"./symbol-CB4EnIrM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-Dz-QwnEr.js";import"./Cross-DXts8bxc.js";import"./Rectangle-CsnSZN8d.js";import"./util-Dxo8gN5i.js";import"./Sector-DgyTxi9i.js";import"./getRadiusAndStrokeWidthFromDot-REedQ_R5.js";import"./dataEntryStyles-CCLQ4_ti.js";import"./ActivePoints-BZ8kbjhg.js";import"./Dot-DenTnnrP.js";import"./activeStyles-DzrHxoPR.js";import"./ErrorBarContext-ByqWTpmf.js";import"./SetGraphicalItem-YYwGglj9.js";import"./ActiveShapeUtils-Bplg8ghV.js";import"./useEffectiveDataKey-lsKNUhT4.js";import"./step-B4pZ8usb.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
