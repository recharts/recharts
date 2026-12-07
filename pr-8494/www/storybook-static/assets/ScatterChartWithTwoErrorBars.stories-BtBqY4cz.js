import{R as r}from"./iframe-DhLkIINr.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-Dil6vy4l.js";import{C as d}from"./CartesianGrid-Cb4hQl_w.js";import{X as c}from"./XAxis-Bhn70JOW.js";import{Y as y}from"./YAxis-CfoZdO_m.js";import{S as h}from"./Scatter-BAUhsRi3.js";import{E as e}from"./ErrorBar-Cu2ClWJI.js";import{T as u}from"./Tooltip-DfLnIkpV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-zCb-Z1Mr.js";import"./zIndexSlice-CRW6kUDG.js";import"./resolveDefaultProps-CjZjtw0M.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-EWBb2bDZ.js";import"./index-BE7rigoo.js";import"./index-BkAlU_WQ.js";import"./axisSelectors-DU5b2af2.js";import"./polarAxisSelectors-B1ukqLQV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DwIlL0zZ.js";import"./index-Cuwgaq-N.js";import"./index-CAYdN67n.js";import"./renderedTicksSlice-BhMguaYi.js";import"./index-D7D7vWUP.js";import"./fillDefinitions-BxXPVjVn.js";import"./CartesianChart-DXPM1F2A.js";import"./chartDataContext-BzBv3BD9.js";import"./CategoricalChart-CnkE9Cro.js";import"./CartesianAxis-Bh3d9Lh0.js";import"./Layer-D3pC06bl.js";import"./Text-KIsFrPBE.js";import"./ZIndexLayer-BvkxdUWX.js";import"./Label-C7mlgAOB.js";import"./types-W_oE5NIh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DqSCvqWn.js";import"./activeStyles-BO4zexDH.js";import"./useAnimationId-DDNjxJC8.js";import"./Curve-CsabU62J.js";import"./step-dnUrcW3G.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BOUPASjZ.js";import"./Symbols-B678ksig.js";import"./symbol-BBIpG_kd.js";import"./ActiveShapeUtils-CYVY1IMT.js";import"./ErrorBarContext-BR-xoyXl.js";import"./SetGraphicalItem-DlQk46ZF.js";import"./useEffectiveDataKey-DIblHjOn.js";import"./useZoomAwareAnimation-Ds8THU3B.js";import"./CSSTransitionAnimate-CTZpO9r9.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CydzcjuA.js";import"./uniqBy-D7UN6SaX.js";import"./iteratee-Byg5y730.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BNzrs7_g.js";import"./Rectangle-B5uIW9PX.js";import"./Sector-DlbecqnP.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Sr as __namedExportsOrder,Ar as default};
