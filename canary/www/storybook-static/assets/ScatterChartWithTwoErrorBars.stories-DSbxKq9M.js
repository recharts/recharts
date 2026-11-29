import{R as r}from"./iframe-DzPZ0FfH.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-CpOXE-wF.js";import{C as d}from"./CartesianGrid-D_0Ujbxi.js";import{X as c}from"./XAxis-Fh76v5Yl.js";import{Y as y}from"./YAxis-D2fvh741.js";import{S as h}from"./Scatter-sJCV6YKL.js";import{E as e}from"./ErrorBar-RPQSw0u0.js";import{T as u}from"./Tooltip-BNj8IsFL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DISlF7Dj.js";import"./zIndexSlice-y71PyA93.js";import"./resolveDefaultProps-CU-uB7Z5.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CmHkCNZo.js";import"./index-Zjet9nMv.js";import"./index-ueonxx1w.js";import"./axisSelectors-D3Javp5g.js";import"./polarAxisSelectors-CAvCzVIi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-HYiZZqQK.js";import"./index-D_bIRi4V.js";import"./index-Abt5A60S.js";import"./renderedTicksSlice-BochDbwL.js";import"./index-CnYbsF_J.js";import"./fillDefinitions-Dqt-HNW0.js";import"./CartesianChart-B_Oz1HDI.js";import"./chartDataContext-29BjZ4TI.js";import"./CategoricalChart-CZrUa7hv.js";import"./CartesianAxis-BeSbWq_G.js";import"./Layer-nnrhAlpK.js";import"./Text-XHQKe1An.js";import"./ZIndexLayer-ozcjTC9C.js";import"./Label-CkxLPWar.js";import"./types-QTRzJTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-yMbU47LJ.js";import"./activeStyles-Bw0H7d_W.js";import"./useAnimationId-xVFql-N1.js";import"./Curve-NqaXbIgl.js";import"./step-DETyHIiQ.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BtUn0O_c.js";import"./Symbols-BOMUjTy2.js";import"./symbol-UYu1Oa96.js";import"./ActiveShapeUtils-DNspZjle.js";import"./ErrorBarContext-y78vaZQq.js";import"./SetGraphicalItem-BikAcYk1.js";import"./useEffectiveDataKey-1Zq-SoS2.js";import"./CSSTransitionAnimate-GjXtXhZt.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-OphDZX2V.js";import"./uniqBy-Cvzqoh8J.js";import"./iteratee-Da0aATax.js";import"./isArguments-yB-y1yaH.js";import"./Cross-C6qplyw2.js";import"./Rectangle-ByH4jfso.js";import"./Sector-B9l3QbR3.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
