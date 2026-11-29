import{R as r}from"./iframe-DhOEC_qw.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-C9rdzOpL.js";import{C as d}from"./CartesianGrid-CLo8PC-z.js";import{X as c}from"./XAxis-e45pm8q8.js";import{Y as y}from"./YAxis-CEXuafCj.js";import{S as h}from"./Scatter-D9pm3gdn.js";import{E as e}from"./ErrorBar-xkKEcd3G.js";import{T as u}from"./Tooltip-BVAVkie2.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./zIndexSlice-CzLE3Qe9.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./axisSelectors-qpFC53ZA.js";import"./polarAxisSelectors-58FKv77D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CHenngTY.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./CartesianAxis-CoA1MVqP.js";import"./Layer-Djz-EMaP.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./Label-DEWlbn3W.js";import"./types-C0kFfdZ0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-DIQT1m5g.js";import"./activeStyles-Knw5fXj9.js";import"./useAnimationId-By9WiNax.js";import"./Curve-B4gKL_D4.js";import"./step-6-ZrsYxx.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DW61o0BL.js";import"./Symbols-Bu6LC_GK.js";import"./symbol-CtdI88sD.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./ErrorBarContext-DDsKaIJs.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./useEffectiveDataKey-DK5-xzcN.js";import"./CSSTransitionAnimate-C42HV9uR.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-JKRcb9rE.js";import"./uniqBy-Ci_Ahz_1.js";import"./iteratee-Bs7Kuy13.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CexCnohK.js";import"./Rectangle-Clo7Fwz_.js";import"./Sector-C3Y-Kmgv.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
