import{R as r}from"./iframe-BKG3IGmU.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-DREVESZ-.js";import{C as d}from"./CartesianGrid-pJrSeiLM.js";import{X as c}from"./XAxis-B5HdvtZu.js";import{Y as y}from"./YAxis-b_5vIx0u.js";import{S as h}from"./Scatter-BgI2TjBl.js";import{E as e}from"./ErrorBar-CjyqnL07.js";import{T as u}from"./Tooltip-DTA6_fjh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DqXjjjN8.js";import"./zIndexSlice-muxjTWyS.js";import"./resolveDefaultProps-BznPM1yS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D4Tky7bp.js";import"./index-D6RSzI5B.js";import"./index-BO7VjlVB.js";import"./axisSelectors-BeP6d98G.js";import"./polarAxisSelectors-BbIzVJ1B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bf5_EXdR.js";import"./index-8qcrPpx6.js";import"./index-Da34f8Un.js";import"./renderedTicksSlice-lbS77qPA.js";import"./index-yE-Zlu3u.js";import"./fillDefinitions-ClzbvhSb.js";import"./CartesianChart-B5veG1C9.js";import"./chartDataContext-B25Hmun2.js";import"./CategoricalChart-CGuFzncm.js";import"./CartesianAxis-DNcVDmK5.js";import"./Layer-DHuwBt0R.js";import"./Text-OP8d_JFQ.js";import"./ZIndexLayer-Cp4ldQ6c.js";import"./Label-DCIHdWzd.js";import"./types-D1dKzUUc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DHIXxxSg.js";import"./activeStyles-CtmJXYl3.js";import"./useAnimationId-4l8SdTTY.js";import"./Curve-C223YdvJ.js";import"./step-BItUdPqc.js";import"./path-BBMZd4YL.js";import"./tooltipContext-IGF6ED_4.js";import"./Symbols-Dlh_U96u.js";import"./symbol-DNQdEbb8.js";import"./ActiveShapeUtils-OI8AIqOn.js";import"./ErrorBarContext-CZfbLzd7.js";import"./SetGraphicalItem-g67iWw6S.js";import"./useEffectiveDataKey-CM29YBRL.js";import"./useZoomAwareAnimation-KLP_awzS.js";import"./CSSTransitionAnimate-BXhxVF8f.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BH5lqBZ4.js";import"./uniqBy-855hGMhE.js";import"./iteratee-CBdsj_KZ.js";import"./isArguments-D_mRQkS-.js";import"./Cross-FpMPvGKB.js";import"./Rectangle-BnzB9Gfe.js";import"./Sector-XKWgSODz.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
