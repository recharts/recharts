import{R as r}from"./iframe-BaYJx1MN.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-CvG-Twka.js";import{C as d}from"./CartesianGrid-Bxeg8Ubl.js";import{X as c}from"./XAxis-Cc-C8TEq.js";import{Y as y}from"./YAxis-C1N7zIs2.js";import{S as h}from"./Scatter-DJ91pNSN.js";import{E as e}from"./ErrorBar-CQK-15LC.js";import{T as u}from"./Tooltip-D1t2e3Qz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CIAYeDMC.js";import"./zIndexSlice-C_8TXGGF.js";import"./resolveDefaultProps-4h9DXR8m.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DSG5goBG.js";import"./index-BDXd3Fph.js";import"./index-BP5AlJBz.js";import"./axisSelectors-DgZOqvvO.js";import"./polarAxisSelectors-Bg2SOjeJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3YKohUA.js";import"./index-6NR78tZR.js";import"./index-4nzt0tdo.js";import"./renderedTicksSlice-BYr-OZk1.js";import"./index-P_yhpUNR.js";import"./fillDefinitions-Ahp2Bd22.js";import"./CartesianChart-GMxhAJoC.js";import"./chartDataContext-DTIIYxs6.js";import"./CategoricalChart-DlQd5OFG.js";import"./CartesianAxis-CpFMre2R.js";import"./Layer-_O9Bp6nY.js";import"./Text-DqWSOCFS.js";import"./ZIndexLayer-B5ECna8q.js";import"./Label-iorzfIP_.js";import"./types-lsSlN2qx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DetW9Iov.js";import"./activeStyles-Chc45t2_.js";import"./useAnimationId-CxgSBn0H.js";import"./Curve-FdqNosqW.js";import"./step-CvP1niW3.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DqLSRZs3.js";import"./Symbols-nBWjqsHZ.js";import"./symbol-BCafST5C.js";import"./ActiveShapeUtils-DhWrFlLr.js";import"./ErrorBarContext-BoikVv-J.js";import"./SetGraphicalItem-DJvoUFS4.js";import"./useEffectiveDataKey-cYwL_QdQ.js";import"./useZoomAwareAnimation-CqMhKY1Q.js";import"./CSSTransitionAnimate-DOxqAR3-.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-D-eW9o-0.js";import"./uniqBy-sKxZ-NeZ.js";import"./iteratee-D4zkJ7ds.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Buzbi_lu.js";import"./Rectangle-BtvqD-nw.js";import"./Sector-Cvdo5_yB.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
