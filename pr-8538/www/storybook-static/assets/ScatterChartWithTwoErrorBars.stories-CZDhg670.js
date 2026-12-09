import{R as r}from"./iframe-BaWePghn.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-DUmozp53.js";import{C as d}from"./CartesianGrid-BYiJ6qbD.js";import{X as c}from"./XAxis-BdfL48BE.js";import{Y as y}from"./YAxis-BZteSVhp.js";import{S as h}from"./Scatter-x1PK2gXc.js";import{E as e}from"./ErrorBar-D47cNWf5.js";import{T as u}from"./Tooltip-BigEcp83.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DbEoIF6y.js";import"./zIndexSlice-CfRO-S9Y.js";import"./resolveDefaultProps-Bl-xNlGV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D5g7anCQ.js";import"./index-CjdXJ58J.js";import"./index-C71hoTzR.js";import"./axisSelectors-C4uEQ9w-.js";import"./polarAxisSelectors-D_klA-zj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XKtSshUy.js";import"./index-BLVCO4mk.js";import"./renderedTicksSlice-1xkMIEYJ.js";import"./index-B_K9MOrh.js";import"./fillDefinitions-DDK0n2TX.js";import"./CartesianChart-D5l2_28b.js";import"./chartDataContext-CQc3HbD0.js";import"./CategoricalChart-eBc3r1cd.js";import"./CartesianAxis-D8us7K50.js";import"./tags-1ets24TJ.js";import"./Layer-Do24uaVI.js";import"./Text-DXqqgCui.js";import"./ZIndexLayer-BQ3fltsE.js";import"./Label-DkpCiO6i.js";import"./types-CIqa_FxH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CF0PTCEp.js";import"./activeStyles-CZToLsx4.js";import"./useAnimationId-DdX0TqDq.js";import"./Curve-4SUb7nw4.js";import"./step-BJ7kuN8L.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Beu5ra9G.js";import"./Symbols-Mbb_aacj.js";import"./symbol-6Ae1__d4.js";import"./ActiveShapeUtils-BezdXoKb.js";import"./ErrorBarContext-BCb_c76K.js";import"./SetGraphicalItem-DND1--Nu.js";import"./useEffectiveDataKey-C-mfynx5.js";import"./CSSTransitionAnimate-CvcfVt7c.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C0X1627J.js";import"./Rectangle-hF29T7o-.js";import"./Sector-CYYCW9ZI.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
