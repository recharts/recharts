import{R as r}from"./iframe-DuGtMXo8.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-DwbcBeu-.js";import{C as d}from"./CartesianGrid-DzWVxxny.js";import{X as c}from"./XAxis-DgezNN4C.js";import{Y as y}from"./YAxis-BJvltq4_.js";import{S as h}from"./Scatter-Cm_qUuUK.js";import{E as e}from"./ErrorBar-D575f7IK.js";import{T as u}from"./Tooltip-B0QD4Pi0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BJBUEv6C.js";import"./zIndexSlice-7YlMwvJ_.js";import"./resolveDefaultProps-Bc9ZY2UG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-27tDgvDs.js";import"./index-DRPugDud.js";import"./index-D0pVnLPm.js";import"./axisSelectors-EvKyCabM.js";import"./polarAxisSelectors-_2f1joXy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DLeuxAqO.js";import"./index-Bo72gMnF.js";import"./renderedTicksSlice-CY4mB3sa.js";import"./index-Dl9HgCjp.js";import"./fillDefinitions-BQ5RDFc9.js";import"./CartesianChart-CwuBP1_E.js";import"./chartDataContext-COiWtvxX.js";import"./CategoricalChart-D_2iADmF.js";import"./CartesianAxis-B0ausRGB.js";import"./tags-1ets24TJ.js";import"./Layer-Bc4rQnea.js";import"./Text-Cx-gqgg0.js";import"./ZIndexLayer-D_u4lgi8.js";import"./Label-DFYFvgCA.js";import"./types-B2WQ77Fl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-i_TLo9ST.js";import"./tooltipContext-C1S2cOM6.js";import"./Curve-BRfEAaRI.js";import"./step-ByUCruET.js";import"./path-BBMZd4YL.js";import"./Symbols-DcQq37iA.js";import"./symbol-E3fprlUo.js";import"./ActiveShapeUtils-lB23GbPH.js";import"./ErrorBarContext-cwLCBHom.js";import"./activeStyles-BhY1i0AX.js";import"./useAnimationId-lnGfYU21.js";import"./SetGraphicalItem-8nGItig0.js";import"./useEffectiveDataKey-DUbqpPFJ.js";import"./CSSTransitionAnimate-CQqoUa9k.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D6qf6Nl0.js";import"./Rectangle-CNEk9a82.js";import"./Sector-D27s-ums.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
