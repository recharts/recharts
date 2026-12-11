import{R as r}from"./iframe-BEGKlIO_.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-CRkh2mwO.js";import{C as d}from"./CartesianGrid-Bro2U6qt.js";import{X as c}from"./XAxis-CVyMCMXl.js";import{Y as y}from"./YAxis-B0DSs-ud.js";import{S as h}from"./Scatter-CxIqDZQc.js";import{E as e}from"./ErrorBar-CdV2smzu.js";import{T as u}from"./Tooltip-DoPFa_qB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DNGuAdaw.js";import"./zIndexSlice-BRs4IkVV.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./axisSelectors-UFlVK4DI.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./CartesianAxis-B7GHxSD3.js";import"./tags-1ets24TJ.js";import"./Layer-ChirSrg-.js";import"./Text-MDDhyRnD.js";import"./ZIndexLayer-CRbkn2pL.js";import"./Label-DFw6j8cP.js";import"./types-BWgV5Wry.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BMvQ898V.js";import"./activeStyles-Dn5-kupk.js";import"./useAnimationId-SA_uEYq1.js";import"./Curve-CmCi8Ywo.js";import"./step-Cmiw8wbz.js";import"./path-BBMZd4YL.js";import"./tooltipContext-srilM0sz.js";import"./Symbols-AzPmKz60.js";import"./symbol-CXx8TY5v.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./ErrorBarContext-j_jS2hQr.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./useEffectiveDataKey-B0joIjHg.js";import"./CSSTransitionAnimate-CHlffxO8.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-07Lw4SAG.js";import"./Rectangle-B02pouTK.js";import"./Sector-XbDObNHc.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
