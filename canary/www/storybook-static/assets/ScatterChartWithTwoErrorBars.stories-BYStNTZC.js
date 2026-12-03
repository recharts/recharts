import{R as r}from"./iframe-de_iHg7s.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-BcBFwlEb.js";import{C as d}from"./CartesianGrid-BrtqsWJy.js";import{X as c}from"./XAxis-CaU4Jfox.js";import{Y as y}from"./YAxis-BAUXbMMh.js";import{S as h}from"./Scatter-dw_IrQpd.js";import{E as e}from"./ErrorBar-Cm3Ewfhp.js";import{T as u}from"./Tooltip-DWwUZdF6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bq99EamB.js";import"./zIndexSlice-BxYYqZ07.js";import"./resolveDefaultProps-B3y8yVXc.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D33U7jXK.js";import"./index-DVX_qNoT.js";import"./index-DSF_1H5X.js";import"./axisSelectors-CNVKbFNz.js";import"./polarAxisSelectors-1GuFaS2O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DK4LpQ2Y.js";import"./index-DYoePCKx.js";import"./index-CW8QIe0z.js";import"./renderedTicksSlice-AjKaEQMd.js";import"./index-Ck8bdvFQ.js";import"./fillDefinitions-CPXFx2mX.js";import"./CartesianChart-9gDdvWTT.js";import"./chartDataContext-CAsA25n0.js";import"./CategoricalChart-DAms0fKp.js";import"./CartesianAxis-Bj6NpR-L.js";import"./Layer-D47fj02h.js";import"./Text-CRBpC81N.js";import"./ZIndexLayer-DR-wNcjM.js";import"./Label-CVnnmEII.js";import"./types-DjcqQXp1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B2IS8F-8.js";import"./activeStyles-C0nKBMtR.js";import"./useAnimationId-DG6sRNYx.js";import"./Curve-BXFWVWVT.js";import"./step-BNKaQq0S.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BoQsKwNe.js";import"./Symbols-BDOrpCEX.js";import"./symbol-CvFcjDT6.js";import"./ActiveShapeUtils-BT3KYPD3.js";import"./ErrorBarContext-DAmuLl83.js";import"./SetGraphicalItem-DnfpyR3Q.js";import"./useEffectiveDataKey-C2sXqLJq.js";import"./useZoomAwareAnimation-CpHDTsTc.js";import"./CSSTransitionAnimate-D3w_QsbJ.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CXQKupgw.js";import"./uniqBy-B4c4IAOS.js";import"./iteratee-CHWOz5-R.js";import"./isArguments-D_mRQkS-.js";import"./Cross-C_ZsxmKe.js";import"./Rectangle-CgiK43hB.js";import"./Sector-BpG0b3p5.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
