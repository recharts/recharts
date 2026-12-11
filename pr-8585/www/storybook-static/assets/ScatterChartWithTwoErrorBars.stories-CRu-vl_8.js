import{R as r}from"./iframe-Dyt_QbkA.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-BqpTbKOQ.js";import{C as d}from"./CartesianGrid-S_FCnN6O.js";import{X as c}from"./XAxis-Dj9VPzsX.js";import{Y as y}from"./YAxis-BYtD6eSc.js";import{S as h}from"./Scatter-uxqNpBbn.js";import{E as e}from"./ErrorBar-B20uw5Az.js";import{T as u}from"./Tooltip-BViIZuvd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-40v_iH86.js";import"./zIndexSlice-DNxkzd79.js";import"./resolveDefaultProps-DEUFXFpP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DDiQhSLi.js";import"./index-DDeEtdT1.js";import"./index-BVxPVNDb.js";import"./axisSelectors-sKzdmKaU.js";import"./polarAxisSelectors-BBUS-fCO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DrYbbaru.js";import"./index-CGMCBYBl.js";import"./renderedTicksSlice-bnzsxvbl.js";import"./index-CV3VEnRW.js";import"./fillDefinitions-DvXcEfYo.js";import"./CartesianChart-C1va3cOc.js";import"./chartDataContext-c59IpMHB.js";import"./CategoricalChart-oVW5zCI5.js";import"./CartesianAxis-B5Q1DENx.js";import"./tags-1ets24TJ.js";import"./Layer-B4EOol-W.js";import"./Text-kSJ17DqL.js";import"./ZIndexLayer-Buy5B2c2.js";import"./Label-CJ4GZIlc.js";import"./types-DbFCsF4M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CHYNEsgq.js";import"./activeStyles-DfIK1zsw.js";import"./useAnimationId-Bf4fdX0M.js";import"./Curve-BSqB1_PG.js";import"./step-D-wSg3ld.js";import"./path-BBMZd4YL.js";import"./tooltipContext-R5KVMz8i.js";import"./Symbols-BYYTdVJT.js";import"./symbol-f7WYSxOv.js";import"./ActiveShapeUtils-BD-XIS_J.js";import"./ErrorBarContext-CBg5taTe.js";import"./SetGraphicalItem-D9IzQ4no.js";import"./useEffectiveDataKey-BBsNh3E2.js";import"./CSSTransitionAnimate-B2AjeZSV.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-jvkZtLu-.js";import"./Rectangle-BlcbLKzA.js";import"./Sector-C1r6xNYo.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
