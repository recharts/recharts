import{R as r}from"./iframe-B_uPn9bG.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-JMU8UAM6.js";import{C as d}from"./CartesianGrid-Jm4aaXrT.js";import{X as c}from"./XAxis-B_0-STYe.js";import{Y as y}from"./YAxis-OGgCrdjl.js";import{S as h}from"./Scatter-BpHc56r_.js";import{E as e}from"./ErrorBar-DUdMqLVL.js";import{T as u}from"./Tooltip-DklEia1s.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-9qf739kQ.js";import"./zIndexSlice-CuDQmpMJ.js";import"./resolveDefaultProps-D9mgShxD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm--yLHUBGv.js";import"./index-DJpwXw-W.js";import"./index-DJv-wBOo.js";import"./axisSelectors-Bak3mNNX.js";import"./polarAxisSelectors-B6moUGe2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr_Sv6iM.js";import"./index-BWDCo9pX.js";import"./index-mqoT-TYz.js";import"./renderedTicksSlice-k-amvS1J.js";import"./index-Bj-j5vI-.js";import"./fillDefinitions-DQbfkwNN.js";import"./CartesianChart-B4RZfvSe.js";import"./chartDataContext-Do3DLpRu.js";import"./CategoricalChart-CZZs61z5.js";import"./CartesianAxis-D1Ka-rrL.js";import"./Layer--XHoncsl.js";import"./Text-Wgf0Ec7A.js";import"./ZIndexLayer-DORQRP57.js";import"./Label-CnzuQqb0.js";import"./types-B6YFCEnB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-B7FHIT6_.js";import"./activeStyles-DW7ljsaC.js";import"./useAnimationId-C3W-xfHh.js";import"./Curve-BU05TiPn.js";import"./step-CrkIWiXR.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CRdeWW88.js";import"./Symbols-D4E2a7G9.js";import"./symbol-CyzOz5sR.js";import"./ActiveShapeUtils-DTY_zhCi.js";import"./ErrorBarContext-Dvh0nywF.js";import"./SetGraphicalItem-DS73EVe5.js";import"./useEffectiveDataKey-Dt6OHyyu.js";import"./useZoomAwareAnimation-D4Wl-1rM.js";import"./CSSTransitionAnimate-n0QzWmSL.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-DjugaH5F.js";import"./uniqBy-Bgo5fAz4.js";import"./iteratee-glMTku-k.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DMDFFDXu.js";import"./Rectangle-BBASs2aK.js";import"./Sector-C72IcZAC.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
