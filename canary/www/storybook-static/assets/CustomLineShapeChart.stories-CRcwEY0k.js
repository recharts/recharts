import{R as t}from"./iframe-DZINKfPY.js";import{R as D,l as p}from"./zIndexSlice-CFaVavg0.js";import{L as v}from"./LineChartArgs-CRL72UCl.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-DvZNji-8.js";import{C as M}from"./CartesianGrid-XnwMG5sb.js";import{X as $}from"./XAxis-CqQUz6SE.js";import{Y as I}from"./YAxis-Bgb9ij7T.js";import{L as O}from"./Legend-CwLZmuyA.js";import{T as W}from"./Tooltip-B16pBbIc.js";import{L as f}from"./Line-q5G_hgl5.js";import{C as X}from"./Curve-C4eU2pjP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-x2m14igr.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-s_TalxOt.js";import"./index-Qs4YxE0o.js";import"./index-Df4IvVd9.js";import"./RechartsWrapper-BUR_mbAO.js";import"./axisSelectors-BH6mfSLi.js";import"./polarAxisSelectors-BnZAt-6F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D0TIAMDo.js";import"./index-fvwtUHQH.js";import"./renderedTicksSlice-kaiLoZE8.js";import"./index-CHouF2X6.js";import"./fillDefinitions-BVZWrUf4.js";import"./CartesianChart-CIwHkm9F.js";import"./chartDataContext-DRlG8uud.js";import"./CategoricalChart-BDXGPVLM.js";import"./CartesianAxis-D-kaDzjn.js";import"./Layer-CfD2Veag.js";import"./Text-D5gzQGih.js";import"./ZIndexLayer-BiHjJTQe.js";import"./Label-BeKYLepr.js";import"./types-D1Qu4GYC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Symbols-B2FvqL9D.js";import"./symbol-fpNLalrN.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-CoFmrZej.js";import"./Cross-BUoQdfuU.js";import"./Rectangle-DHn47sG-.js";import"./util-Dxo8gN5i.js";import"./Sector-CoONKc47.js";import"./getRadiusAndStrokeWidthFromDot-X59xC1xQ.js";import"./useZoomAwareAnimation-D_1YHVO0.js";import"./dataEntryStyles-sPy5urH7.js";import"./ActivePoints-C3wInPU8.js";import"./Dot-I8h6-HFA.js";import"./activeStyles-5_EzUruF.js";import"./ErrorBarContext-eUAS_jS5.js";import"./SetGraphicalItem-DbD8APbb.js";import"./ActiveShapeUtils-Bb8xpV0p.js";import"./useEffectiveDataKey-CsRoPRzI.js";import"./step-DJZztBOO.js";const qt={component:A,argTypes:v,docs:{autodocs:!1}},k=c=>{const{tick:o,tickInterval:h=30,...l}=c,{points:m}=l,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],i=m[a];if(p(r.x)&&p(r.y)&&p(i.x)&&p(i.y)){let e=Math.abs(r.x-i.x);const g=(i.x-r.x)/e,u=(i.y-r.y)/e,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(e/h-1)),R=e/P;let n=h/2,{x:y,y:C}=r;for(;e-n>0;)e-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},o)),n=R}}return t.createElement("g",{style:{color:l.stroke}},t.createElement(X,{...l}),d)},s={render:c=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...c},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:o=>t.createElement(k,{...o,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:o=>t.createElement(k,{...o,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},zt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};export{s as CustomLineShapeChart,zt as __namedExportsOrder,qt as default};
