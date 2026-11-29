import{R as r}from"./iframe-3Il-6EKV.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-fgJX9GQj.js";import{C as d}from"./CartesianGrid-6XOmWfCo.js";import{X as c}from"./XAxis-DmILM4Ke.js";import{Y as y}from"./YAxis-DZOjuUN1.js";import{S as h}from"./Scatter-rNriGAAP.js";import{E as e}from"./ErrorBar-BFe0ubcI.js";import{T as u}from"./Tooltip-DO-LWmLv.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-s6Vs5Xpk.js";import"./zIndexSlice-R2GrKf5v.js";import"./resolveDefaultProps-DWr6cYN1.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Dgg6qtSz.js";import"./index-BVF0kXHx.js";import"./index-1nXePcyN.js";import"./axisSelectors-DCnWkJVk.js";import"./polarAxisSelectors-fwlxABjh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BAKTnjax.js";import"./index-ci5i4wie.js";import"./index-WxTRzxAc.js";import"./renderedTicksSlice-CNgYWrGR.js";import"./index-COioUcWp.js";import"./fillDefinitions-DSzXNzWY.js";import"./CartesianChart-DX5gv-no.js";import"./chartDataContext-CqchZXTT.js";import"./CategoricalChart-DYbGd5bt.js";import"./CartesianAxis-D5Q1qJ6n.js";import"./Layer-Dxbn270H.js";import"./Text-DypPSdGW.js";import"./ZIndexLayer-DbqtyGyr.js";import"./Label-BleBNECW.js";import"./types-BeYmPwAQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Ys591qFx.js";import"./activeStyles-CnXixr5S.js";import"./useAnimationId-C9nBTiBH.js";import"./Curve-BCv1reWL.js";import"./step-DGQmTggn.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CHI6EcsN.js";import"./Symbols-BEmpWtmF.js";import"./symbol-jiS3uqEh.js";import"./ActiveShapeUtils-DMxtnaFo.js";import"./ErrorBarContext-DOK4A7u1.js";import"./SetGraphicalItem-B3UvekQK.js";import"./useEffectiveDataKey-C0cx-fvf.js";import"./CSSTransitionAnimate-B0A2iAxB.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BTRW8uzr.js";import"./uniqBy-BaC169Ne.js";import"./iteratee-BXEZbglb.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BDEgPzRI.js";import"./Rectangle-DK2SP0z9.js";import"./Sector-W3gj33zU.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
