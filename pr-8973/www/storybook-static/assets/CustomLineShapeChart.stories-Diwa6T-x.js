import{R as t}from"./iframe-CPvxloKG.js";import{R as D,m as p}from"./zIndexSlice-ByjB8jSj.js";import{L as v}from"./LineChartArgs-BLaR67-W.js";import{g as K}from"./utils-ePvtT4un.js";import{p as T}from"./Page-Cj8EiXz7.js";import{L as A}from"./LineChart-C-nrdZvx.js";import{C as M}from"./CartesianGrid-ChE8RUYc.js";import{X as $}from"./XAxis-Bu78uszS.js";import{Y as I}from"./YAxis-B7pXQHo9.js";import{L as O}from"./Legend-Z5YZ2q_h.js";import{T as W}from"./Tooltip-D6Ymbj-v.js";import{L as f}from"./Line-Cx_oNRMh.js";import{C as X}from"./Curve-C6eu-7xN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CX--t6wj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BPfGM0UO.js";import"./index-BMBjg64P.js";import"./index-CcGUBG9N.js";import"./RechartsWrapper-DxZ6nUDc.js";import"./axisSelectors-BpgMU7gT.js";import"./viewport-u_s62_-G.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cy3yz5-h.js";import"./index-WCO87muc.js";import"./renderedTicksSlice-DG4Ub93x.js";import"./index-1BijX_WV.js";import"./fillDefinitions-upGl5Hwb.js";import"./CartesianChart-Cj66w-MQ.js";import"./chartDataContext-DSwiNLHn.js";import"./CategoricalChart-XY4ZGoR7.js";import"./getTicks-CyXwXNac.js";import"./Text-CO5K6Qk9.js";import"./ZIndexLayer-DKLpy8s2.js";import"./CartesianAxis-C9jEP-ZJ.js";import"./tags-1ets24TJ.js";import"./Layer-D7t6myoG.js";import"./Label-DX_dgRrz.js";import"./types-BoNRr0Gt.js";import"./zoomAnimationRegistry-Jgzp-3W-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CfddKfo7.js";import"./symbol-9H2w6PeS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useAnimationId-lwBtZNzD.js";import"./Cross-Z0KYIBFf.js";import"./Rectangle-C_UsxsLz.js";import"./util-Dxo8gN5i.js";import"./Sector-CALUNnoV.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CElVtopo.js";import"./ActivePoints-CMj5sExT.js";import"./Dot-BjdluiIL.js";import"./activeStyles-DMMPTXcZ.js";import"./ErrorBarContext-MrE16R4a.js";import"./SetGraphicalItem-9U5XtdQh.js";import"./useIsDotOffScreen-C2IjsVvz.js";import"./ActiveShapeUtils-DJTGawMb.js";import"./useEffectiveDataKey-BNZdDgw1.js";import"./step-CCM410MA.js";const Ht={component:A,argTypes:v,docs:{autodocs:!1}},k=l=>{const{tick:i,tickInterval:h=30,...c}=l,{points:m}=c,d=[];if(m)for(let a=1,S=m.length;a<S;++a){let b=0;const r=m[a-1],e=m[a];if(r!=null&&e!=null&&p(r.x)&&p(r.y)&&p(e.x)&&p(e.y)){let o=Math.abs(r.x-e.x);const g=(e.x-r.x)/o,u=(e.y-r.y)/o,w=Math.atan2(u,g)*180/Math.PI,P=Math.abs(Math.floor(o/h-1)),R=o/P;let n=h/2,{x:y,y:C}=r;for(;o-n>0;)o-=n,y+=g*n,C+=u*n,d.push(t.createElement("g",{key:`${a}-${++b}`,transform:`translate(${y} ${C}) rotate(${w})`},i)),n=R}}return t.createElement("g",{style:{color:c.stroke}},t.createElement(X,{...c}),d)},s={render:l=>t.createElement(D,{width:"100%",height:"100%"},t.createElement(A,{...l},t.createElement(M,{strokeDasharray:"3 3"}),t.createElement($,{dataKey:"name"}),t.createElement(I,null),t.createElement(O,null),t.createElement(W,{cursor:{stroke:"gold",strokeWidth:2},defaultIndex:3}),t.createElement(f,{type:"linear",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8},shape:i=>t.createElement(k,{...i,tick:t.createElement("circle",{r:5,fill:"currentColor"})})}),t.createElement(f,{type:"linear",dataKey:"uv",stroke:"#82ca9d",shape:i=>t.createElement(k,{...i,tick:t.createElement("rect",{x:-5,y:-5,width:10,height:10,fill:"currentColor"})})}))),args:{...K(v),width:500,height:300,data:T,margin:{top:5,right:30,left:20,bottom:5}}},Jt=["CustomLineShapeChart"];var L,x,E;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
