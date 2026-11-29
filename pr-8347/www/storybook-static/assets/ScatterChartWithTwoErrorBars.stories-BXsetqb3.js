import{R as r}from"./iframe-CmRgD399.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-BYJhJzLV.js";import{C as d}from"./CartesianGrid-B-VGaZQu.js";import{X as c}from"./XAxis-CUkCn6uc.js";import{Y as y}from"./YAxis-DwKs3EIb.js";import{S as h}from"./Scatter-CjcJvFu2.js";import{E as e}from"./ErrorBar-DKO-VvFw.js";import{T as u}from"./Tooltip-D70pPpcM.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-WdjS1FFC.js";import"./zIndexSlice-B73vcrtS.js";import"./resolveDefaultProps-Ct4ZhpZg.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-cD3C730f.js";import"./index-CFiqg9VJ.js";import"./index-COoev-mg.js";import"./axisSelectors-CVBh2ZmV.js";import"./polarAxisSelectors-DUkB9GQe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-De9mOPKj.js";import"./index-zr-0PG8C.js";import"./index-N8UVGYoE.js";import"./renderedTicksSlice-C3u-RNM3.js";import"./index-LCIhVhqK.js";import"./fillDefinitions-WuGUMZHg.js";import"./CartesianChart-BAfIxIM3.js";import"./chartDataContext-6ETsal6o.js";import"./CategoricalChart-D8bq8NZe.js";import"./CartesianAxis-DVV5YGNZ.js";import"./Layer-Chg0BFk_.js";import"./Text-DPcL0PwZ.js";import"./ZIndexLayer-CcRFu1CL.js";import"./Label-C47qwOUR.js";import"./types-DIYavr-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-KMBfCxyP.js";import"./activeStyles-DILV6qON.js";import"./useAnimationId-8c3c4Ew8.js";import"./Curve-CNwmlEG1.js";import"./step-BiMt83dw.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DjHyx-qa.js";import"./Symbols-BogCKT-f.js";import"./symbol-CceCFxYL.js";import"./ActiveShapeUtils-BwA1f0yg.js";import"./ErrorBarContext-B9eXcttM.js";import"./SetGraphicalItem-CqXo-M5K.js";import"./useEffectiveDataKey-CCx2eMth.js";import"./CSSTransitionAnimate-D5axoomC.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Bwps61Y2.js";import"./uniqBy-C11OQ2Ve.js";import"./iteratee-CpQpX6CF.js";import"./isArguments-yB-y1yaH.js";import"./Cross-C0gbqnXA.js";import"./Rectangle-CrLFPJJa.js";import"./Sector-Cs6m25i_.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
