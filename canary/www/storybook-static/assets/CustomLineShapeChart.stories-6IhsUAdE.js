import{R as t}from"./iframe-BS2xPZAd.js";import{R as D,m as p}from"./zIndexSlice-1iJAenVc.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-CjLwc71u.js";import{C as M}from"./CartesianGrid-raK2-0Id.js";import{X as $}from"./XAxis-DgfbMA2w.js";import{Y as I}from"./YAxis-D0gf0i6c.js";import{L as O}from"./Legend-BRJr3rL2.js";import{T as W}from"./Tooltip-CvIWRDv1.js";import{L as f}from"./Line-79Ee9xUe.js";import{C as X}from"./Curve-Dfm4uTFB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdOMSJ0m.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C2Vurz1g.js";import"./index-CQO33So0.js";import"./index-tHDsWRb5.js";import"./RechartsWrapper-B-1nyQOu.js";import"./axisSelectors-DVh4OuFv.js";import"./viewport-DsXZFJ4C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C0f96lGl.js";import"./index-DK_Q4Hw2.js";import"./renderedTicksSlice-U3ny0jsf.js";import"./index-DkdpiFMR.js";import"./fillDefinitions-C9sHCual.js";import"./CartesianChart-D1B5SC_g.js";import"./chartDataContext-Cu93LmI0.js";import"./CategoricalChart-DFSxJ1Dd.js";import"./getTicks-B-oyfCei.js";import"./Text-D60c4nHR.js";import"./ZIndexLayer-Bc9hRtBv.js";import"./CartesianAxis-jPu4gPbD.js";import"./tags-1ets24TJ.js";import"./Layer-cwwM15BN.js";import"./Label-UrFlOWr3.js";import"./types-1vaV77eC.js";import"./zoomAnimationRegistry-Bv-f4fJr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DpSkTYQH.js";import"./symbol-BsFfYA3y.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-C4DTpbeN.js";import"./Cross-BZLw1Tgo.js";import"./Rectangle-DkOiXVk3.js";import"./util-Dxo8gN5i.js";import"./Sector-D9xRBkWB.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DEC-l41q.js";import"./ActivePoints-C_0OMKQO.js";import"./Dot-DCGVKtLC.js";import"./activeStyles-GDi7fFNA.js";import"./ErrorBarContext-DEY-esoP.js";import"./SetGraphicalItem-E6PJoDI6.js";import"./useIsDotOffScreen-B8aHeqLt.js";import"./ActiveShapeUtils-rkUyg4_w.js";import"./useEffectiveDataKey-C8TCUWBJ.js";import"./step-DRyAJtYv.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=l=>{const{tick:i,tickInterval:h=30,...c}=l,{points:m}=c,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],e=m[a];if(r!=null&&e!=null&&p(r.x)&&p(r.y)&&p(e.x)&&p(e.y)){let o=Math.abs(r.x-e.x);const g=(e.x-r.x)/o,u=(e.y-r.y)/o,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(o/h-1)),R=o/P;let n=h/2,{x:y,y:C}=r;for(;o-n>0;)o-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},i)),n=R}}return t.createElement("g",{style:{color:c.stroke}},t.createElement(X,{...c}),d)},s={render:l=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...l},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:i=>t.createElement(k,{...i,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:i=>t.createElement(k,{...i,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
