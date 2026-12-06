import{R as r}from"./iframe-BwQOarCv.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-CidYPowC.js";import{C as d}from"./CartesianGrid-Cn62Wih6.js";import{X as c}from"./XAxis-CevTrBW2.js";import{Y as y}from"./YAxis-BDRhKjcO.js";import{S as h}from"./Scatter-Cqh4zcma.js";import{E as e}from"./ErrorBar-CVgz90-7.js";import{T as u}from"./Tooltip-BwscyU-E.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ZKGx2Be-.js";import"./zIndexSlice-Dw5N3AN7.js";import"./resolveDefaultProps-Bx5dLy4a.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bz3WqsIG.js";import"./index-DZX0PkU2.js";import"./index-CUmGdJzJ.js";import"./axisSelectors-B1g_DgmO.js";import"./polarAxisSelectors-8PpXjLl6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DkR5cJLM.js";import"./index-CiXu6xax.js";import"./index-D2DVivOI.js";import"./renderedTicksSlice-BTCWNy8m.js";import"./index-Dd2SPGDS.js";import"./fillDefinitions-CCfZQ-Oi.js";import"./CartesianChart-B2nouMak.js";import"./chartDataContext-BQ8bDq42.js";import"./CategoricalChart-BcKoAFGB.js";import"./CartesianAxis-CTh8HA1o.js";import"./Layer-Bfpsqvb2.js";import"./Text-DlYv3p5K.js";import"./ZIndexLayer-jiKm3yDu.js";import"./Label-BgdCedIs.js";import"./types-B8wmtQCx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BjsaDCbp.js";import"./activeStyles-BHTDgQf2.js";import"./useAnimationId-AEwmDJvP.js";import"./Curve-Bs7t380Q.js";import"./step-B8gwyJaf.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Di5E7x3F.js";import"./Symbols-BOmJ2-in.js";import"./symbol-D7yRlBom.js";import"./ActiveShapeUtils-nFRmjEdz.js";import"./ErrorBarContext-i5NFgtoo.js";import"./SetGraphicalItem-CI9CO3TK.js";import"./useEffectiveDataKey-D-0QygB5.js";import"./useZoomAwareAnimation-DLvt9NOd.js";import"./CSSTransitionAnimate-BWcm7G6-.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Bhhtmnqm.js";import"./uniqBy-C2aaBWNz.js";import"./iteratee-CvNH5g4c.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BSZZpyNB.js";import"./Rectangle-0bmBOvUN.js";import"./Sector-DrgqsU5K.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
