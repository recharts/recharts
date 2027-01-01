import{R as r}from"./iframe-C0yMigBV.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-DLpEUxMd.js";import{C as d}from"./CartesianGrid-Ct9Rwg4i.js";import{X as c}from"./XAxis-CczYDDd8.js";import{Y as y}from"./YAxis-DUmta7Kh.js";import{S as h}from"./Scatter-EFJoTVEn.js";import{E as e}from"./ErrorBar-CY8t25j3.js";import{T as u}from"./Tooltip-CaNV8bqk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-lGGQadOF.js";import"./zIndexSlice-BO7ZVEXd.js";import"./resolveDefaultProps-D4VeuPgh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Do4wcydz.js";import"./index-DTaNFiwk.js";import"./index-CgWxPj94.js";import"./axisSelectors-CBiY5ctr.js";import"./viewport-DB1Tj4fT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-M3agsHYe.js";import"./index-DI1q2dHk.js";import"./renderedTicksSlice-C09GZOB8.js";import"./index-YAw5rp_r.js";import"./fillDefinitions-Cfdk8hZA.js";import"./CartesianChart-Cl5-dCYf.js";import"./chartDataContext-D72iHyQ2.js";import"./CategoricalChart-hvHgX9df.js";import"./getTicks-C-NR4bmf.js";import"./Text-CGYokell.js";import"./ZIndexLayer-CTbw6zL7.js";import"./CartesianAxis-a0qjUF0R.js";import"./tags-1ets24TJ.js";import"./Layer-NczUQ-fz.js";import"./Label-Dzw2Fp7O.js";import"./types-DIk0F3-3.js";import"./zoomAnimationRegistry-DWglq-U1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-G2dOB9i7.js";import"./tooltipContext-CuPmiURw.js";import"./Curve-DrxZ2CIC.js";import"./step-BW8u4Hag.js";import"./path-BBMZd4YL.js";import"./Symbols-CBH5VDC9.js";import"./symbol-CDcg3-ve.js";import"./ActiveShapeUtils-Cbg910Wn.js";import"./ErrorBarContext-DdPjB6-U.js";import"./activeRowSelectors-DoVknjMh.js";import"./activeStyles-SmXfNkIc.js";import"./useAnimationId-IrRleIZK.js";import"./SetGraphicalItem-Cii6pC0U.js";import"./useEffectiveDataKey-C_DxsYVK.js";import"./CSSTransitionAnimate-HYRFIWbG.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-dZEeydGt.js";import"./Rectangle-wo31XGi0.js";import"./Sector-DbSAFGHl.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
