import{R as r}from"./iframe-hdPFbcY-.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-BZB9_tea.js";import{C as d}from"./CartesianGrid-BMztZhtK.js";import{X as c}from"./XAxis-CJ-TJ5cy.js";import{Y as y}from"./YAxis-0IIPip05.js";import{S as h}from"./Scatter-Cl6N9d4j.js";import{E as e}from"./ErrorBar-BAVpwRCc.js";import{T as u}from"./Tooltip-DGvSCqJx.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BfTNNKhg.js";import"./zIndexSlice-Bh5N__tO.js";import"./resolveDefaultProps-C5uyN-bE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BDg71OV-.js";import"./index-BIaM1cDm.js";import"./index-CZdupm__.js";import"./axisSelectors-6GK3XYV-.js";import"./polarAxisSelectors-UCNXAzys.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Btz_Hf3i.js";import"./index-DP7_Q-Pd.js";import"./index-BWiPjUqd.js";import"./renderedTicksSlice-H9VnonxZ.js";import"./index-CDpE2rpC.js";import"./fillDefinitions-7JvgxEND.js";import"./CartesianChart-Byy-6dng.js";import"./chartDataContext-BI7yjgN3.js";import"./CategoricalChart-RA_tuGMJ.js";import"./CartesianAxis-BYZmyhE2.js";import"./Layer-tHmLPCnL.js";import"./Text-DHa1uW05.js";import"./ZIndexLayer-BZgEGgcy.js";import"./Label-B-AkeMMZ.js";import"./types-HAyPB9rN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Dfdo-0Al.js";import"./activeStyles-Cugm1cdB.js";import"./useAnimationId-PRDkV3wl.js";import"./Curve-Chzq4-yk.js";import"./step-BLOkCHVt.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CtUKHFZI.js";import"./Symbols-C_IETYVz.js";import"./symbol-CYDG1pH8.js";import"./ActiveShapeUtils-CJjqVPJr.js";import"./ErrorBarContext-JPUoc8O8.js";import"./SetGraphicalItem-Uj7ML84N.js";import"./useEffectiveDataKey-sL1FNxgG.js";import"./useZoomAwareAnimation-AE2F2wja.js";import"./CSSTransitionAnimate-BD4XA983.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-AbyvhC8l.js";import"./uniqBy-XF2TLSxm.js";import"./iteratee-B7o_evH6.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CL-5jRDT.js";import"./Rectangle-B8kVDqz8.js";import"./Sector-p0M62_x1.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
