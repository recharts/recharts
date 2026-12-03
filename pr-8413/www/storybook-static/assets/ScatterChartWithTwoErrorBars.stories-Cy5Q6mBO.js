import{R as r}from"./iframe-D86DSFa0.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-DUnX0A8H.js";import{C as d}from"./CartesianGrid-BmqcB35W.js";import{X as c}from"./XAxis-9kwfybrU.js";import{Y as y}from"./YAxis-Ba73BEnW.js";import{S as h}from"./Scatter-DMyxqcgx.js";import{E as e}from"./ErrorBar-cUFt4sqX.js";import{T as u}from"./Tooltip-D-IDwz-B.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cym01yBA.js";import"./zIndexSlice-Bi_5Q9V4.js";import"./resolveDefaultProps-CeazGsh6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSOC9e6R.js";import"./index-Cvkfmaj_.js";import"./index-DIWn_zOG.js";import"./axisSelectors-p2xcA1Ga.js";import"./polarAxisSelectors-B0TdnTKd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqXZpYe_.js";import"./index-BU_JA29Z.js";import"./index-8xcJURoH.js";import"./renderedTicksSlice-BMXnVD3x.js";import"./index-DygdOtDc.js";import"./fillDefinitions-Cv9mLmmd.js";import"./CartesianChart-BONtJ_9u.js";import"./chartDataContext-McfY2F44.js";import"./CategoricalChart-CdRw7ryJ.js";import"./CartesianAxis-DQFRjeme.js";import"./Layer-1kaqjogI.js";import"./Text--hbsldAf.js";import"./ZIndexLayer-uV1gIwWi.js";import"./Label-BSAxfA9Z.js";import"./types-Cvqn9sqO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-5fsHpaam.js";import"./activeStyles-DkktW1N4.js";import"./useAnimationId-D8bnUZjX.js";import"./Curve-CWm0ti_N.js";import"./step-DveGloxS.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BW7GTBGh.js";import"./Symbols-DhdlMx6q.js";import"./symbol-DdHtaZ-6.js";import"./ActiveShapeUtils-CbGGPxJ2.js";import"./ErrorBarContext-BhaxZaW1.js";import"./SetGraphicalItem-BV4-mU7R.js";import"./useEffectiveDataKey-B1NcpVMt.js";import"./useZoomAwareAnimation-BJs0MSyl.js";import"./CSSTransitionAnimate-DjyU_P3B.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-D-PJHqYW.js";import"./uniqBy-iKdWClSP.js";import"./iteratee-DoeQcoGi.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DwA8Lo8v.js";import"./Rectangle-CTC8lpiw.js";import"./Sector-CouNzWsH.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
