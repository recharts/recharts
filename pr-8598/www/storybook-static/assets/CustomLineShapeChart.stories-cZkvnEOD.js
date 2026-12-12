import{R as t}from"./iframe-DuAyNm1K.js";import{R as D,l as s}from"./zIndexSlice-CP3MoM8z.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-x_-1UUbz.js";import{C as M}from"./CartesianGrid-Sgw82Br2.js";import{X as $}from"./XAxis-kMitdb1l.js";import{Y as I}from"./YAxis-GPUYRCsh.js";import{L as O}from"./Legend-DbvDSCOQ.js";import{T as W}from"./Tooltip-C9DfUuAu.js";import{L as f}from"./Line-DDZxqU0L.js";import{C as X}from"./Curve-Cd7w8_kJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bue2f2x6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CbSrJKB6.js";import"./index-Bfzqe5_n.js";import"./index-CjyYuz9O.js";import"./RechartsWrapper-Zuxoc6d3.js";import"./axisSelectors-DHwWGFIi.js";import"./polarAxisSelectors-JJSreeeT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BbstxesM.js";import"./index-DD3dXyjw.js";import"./renderedTicksSlice-DmniwXw5.js";import"./index-DRUKo1Q8.js";import"./fillDefinitions-C26FTl7v.js";import"./CartesianChart-DDrZ6voJ.js";import"./chartDataContext-DlQfdss8.js";import"./CategoricalChart-ZWKITlFJ.js";import"./CartesianAxis-B6BKAtZn.js";import"./tags-1ets24TJ.js";import"./Layer-BUidkAQR.js";import"./Text-B81yGJgP.js";import"./ZIndexLayer-opH3zh86.js";import"./Label-BG0sEBzK.js";import"./types-iLWepYkm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Cps6XVdX.js";import"./symbol-CqlaZ00T.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-Bf4GC6Sw.js";import"./Cross-CXc9OhYT.js";import"./Rectangle-BPrqH6L6.js";import"./util-Dxo8gN5i.js";import"./Sector-CFVRkI_O.js";import"./getRadiusAndStrokeWidthFromDot-BsyvVc7D.js";import"./dataEntryStyles-DRuUEw6j.js";import"./ActivePoints-CpJ5IqZ5.js";import"./Dot-Qe1qTRcr.js";import"./activeStyles-oWhuhsAj.js";import"./ErrorBarContext-Ca_vrW_J.js";import"./SetGraphicalItem-DFvWloCj.js";import"./ActiveShapeUtils-D8CR-iv2.js";import"./useEffectiveDataKey-Bl2BtARS.js";import"./step-J-OG9z_U.js";const Nt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(s(r.x)&&s(r.y)&&s(i.x)&&s(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},p={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},qt=["CustomLineShapeChart"];var L,x,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
