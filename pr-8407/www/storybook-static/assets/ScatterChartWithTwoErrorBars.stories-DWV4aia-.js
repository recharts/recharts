import{R as r}from"./iframe-DWikqvmp.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-CyIacgJO.js";import{C as d}from"./CartesianGrid-AnGGtsHX.js";import{X as c}from"./XAxis-A2qswzEs.js";import{Y as y}from"./YAxis-DtKWdtWg.js";import{S as h}from"./Scatter-CpOTPra7.js";import{E as e}from"./ErrorBar-BriX0_fj.js";import{T as u}from"./Tooltip-fK9EAZmA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BuKqe1bu.js";import"./zIndexSlice-DTNGBHVI.js";import"./resolveDefaultProps-ClJ3kOxQ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-UewDMam7.js";import"./index-DpnpWnJi.js";import"./index-txE16xgG.js";import"./axisSelectors-DZj-33KK.js";import"./polarAxisSelectors-DAwbBHQ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CX9D6-2W.js";import"./index-CxzLPvWJ.js";import"./index-oJHWqKnp.js";import"./renderedTicksSlice-CRAjagEd.js";import"./index-Bnte_b5g.js";import"./fillDefinitions-CbDasDhG.js";import"./CartesianChart-vEbMLi9z.js";import"./chartDataContext-BxqmzaHj.js";import"./CategoricalChart-D8T47uEZ.js";import"./CartesianAxis-DUGVrRdo.js";import"./Layer-vd2ArqB9.js";import"./Text-DE2WDKWu.js";import"./ZIndexLayer-Dl8-v2M1.js";import"./Label-CUnUZJzX.js";import"./types-DIDYRyH8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-YWzxg0X7.js";import"./activeStyles-DrPRUpKO.js";import"./useAnimationId-DB5S-xQy.js";import"./Curve-EnMgUOBp.js";import"./step-0sUE2A1A.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BdLAD1CC.js";import"./Symbols-CUoyEaoD.js";import"./symbol-CaHCjlsF.js";import"./ActiveShapeUtils-vYkIrlZq.js";import"./ErrorBarContext-Df0aJK2F.js";import"./SetGraphicalItem-CwVOcWVL.js";import"./useEffectiveDataKey-Bl8AueY1.js";import"./useZoomAwareAnimation-zwK7HmdI.js";import"./CSSTransitionAnimate-B5sFQzqn.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CqgERjH4.js";import"./uniqBy-Ba6O1dPx.js";import"./iteratee-ANRC2gm5.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DLWXttRI.js";import"./Rectangle-B476fiNh.js";import"./Sector-DSAiVP5z.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
