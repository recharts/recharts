import{R as r}from"./iframe-LefvSoNK.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-BsieW5VM.js";import{C as d}from"./CartesianGrid-ChqZRtpu.js";import{X as c}from"./XAxis-BGv9sX39.js";import{Y as y}from"./YAxis-An5689he.js";import{S as h}from"./Scatter-fyDChb4Q.js";import{E as e}from"./ErrorBar-Ba9xlQlt.js";import{T as u}from"./Tooltip-BObCk_AD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CevNS88N.js";import"./zIndexSlice-C_nK-t-C.js";import"./resolveDefaultProps-CO2rA0Bu.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-KZUeoIG1.js";import"./index-DCkvlVgU.js";import"./index-do7iuxFW.js";import"./axisSelectors-vQPYgHzB.js";import"./polarAxisSelectors-DVImMmtM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CsH8D5PT.js";import"./index-B6XZGW2C.js";import"./renderedTicksSlice-Dyv2GNu5.js";import"./index-DuKIsmWz.js";import"./fillDefinitions-CuZEFoTO.js";import"./CartesianChart-DQq12C2v.js";import"./chartDataContext-DuOm4-xz.js";import"./CategoricalChart-BG0d4-ob.js";import"./CartesianAxis-B9dX2m2I.js";import"./tags-1ets24TJ.js";import"./Layer-DDBMmhLz.js";import"./Text-D34iMlhp.js";import"./ZIndexLayer-Cy8qgqE6.js";import"./Label-D-zbDj6P.js";import"./types-BFpcLIL8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-C-Mh4Ty5.js";import"./tooltipContext-CPKbOfnz.js";import"./Curve-Dm0zhW14.js";import"./step-DkfNORXU.js";import"./path-BBMZd4YL.js";import"./Symbols-idX9kwTQ.js";import"./symbol-BMwC5gHz.js";import"./ActiveShapeUtils-7gVRKNFL.js";import"./ErrorBarContext-CVtOHtty.js";import"./activeStyles-Dnwcirbi.js";import"./useAnimationId-B6I_vXTZ.js";import"./SetGraphicalItem-2drze97E.js";import"./useEffectiveDataKey-DO6sx1G0.js";import"./CSSTransitionAnimate-QPuXSu8J.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DTJ6-2Mh.js";import"./Rectangle-CcmkGtge.js";import"./Sector-BIie8p5N.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
