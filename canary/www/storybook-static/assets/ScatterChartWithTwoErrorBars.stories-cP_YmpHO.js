import{R as r}from"./iframe-BOQ4TPPn.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-B_iCV6N5.js";import{C as d}from"./CartesianGrid-D81psj_4.js";import{X as c}from"./XAxis-CGSzTTtO.js";import{Y as y}from"./YAxis-DFNOkMwb.js";import{S as h}from"./Scatter-BECJXxwj.js";import{E as e}from"./ErrorBar-D5Q9Lp34.js";import{T as u}from"./Tooltip-CbZP54z0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D-zyLTwy.js";import"./zIndexSlice-BTa5LeHk.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./axisSelectors-nnGwhWra.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WBXXbIn7.js";import"./index-DEeDddOa.js";import"./index-BAyqBD0R.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./CartesianAxis-BHotDXJL.js";import"./Layer-JDHvRsHA.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./Label-Ck8stOM6.js";import"./types-BLm7htka.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Bq0CGuel.js";import"./activeStyles-iQSuByAb.js";import"./useAnimationId-CoUkvj67.js";import"./Curve-CYPirR0z.js";import"./step-yhVUcxTD.js";import"./path-BBMZd4YL.js";import"./tooltipContext-AUt5b40v.js";import"./Symbols-D97IrPCq.js";import"./symbol-IQWT26E8.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./ErrorBarContext-BKBLU3lK.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./useEffectiveDataKey-1POVgpGG.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./CSSTransitionAnimate-B3znRTEp.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BASfHyHM.js";import"./uniqBy-B1WFxggm.js";import"./iteratee-BuGllaNP.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Dah50jZ9.js";import"./Rectangle-JfDamb53.js";import"./Sector-D5j-rskG.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
