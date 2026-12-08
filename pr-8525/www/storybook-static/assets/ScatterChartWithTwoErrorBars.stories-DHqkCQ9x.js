import{R as r}from"./iframe-OnGNXNpF.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-BhIICxNv.js";import{C as d}from"./CartesianGrid-D9LlUyBw.js";import{X as c}from"./XAxis-D0cP5PBB.js";import{Y as y}from"./YAxis-nEAsQ4J5.js";import{S as h}from"./Scatter-vM23vPfp.js";import{E as e}from"./ErrorBar-B_46C1Bo.js";import{T as u}from"./Tooltip-C6ZI6H2A.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-cLd8lRxO.js";import"./zIndexSlice-upk2XjN2.js";import"./resolveDefaultProps-C6oxPH7I.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CDKLcMHP.js";import"./index-anwWy69S.js";import"./index-BMkiwq5D.js";import"./axisSelectors-kWmzHYbs.js";import"./polarAxisSelectors-ph5HESAC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DW2Q9qIV.js";import"./index-C6_4ZuJ6.js";import"./renderedTicksSlice-ge2BRVMi.js";import"./index-Fiqb7I2J.js";import"./fillDefinitions-BSxqa574.js";import"./CartesianChart-C_l9rPsS.js";import"./chartDataContext-BcUK3_6S.js";import"./CategoricalChart-Dz02l8m5.js";import"./CartesianAxis-BKYWkhUB.js";import"./Layer-DvPOx4bo.js";import"./Text-CewVZyi-.js";import"./ZIndexLayer-D6pSLaUT.js";import"./Label-CSU88JvP.js";import"./types-C11mSzgp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./dataEntryStyles-Cb4Vch6c.js";import"./activeStyles-CvUjdjx4.js";import"./useAnimationId-DyVGMYGA.js";import"./Curve-DANsOCH3.js";import"./step-DlOFspkC.js";import"./path-BBMZd4YL.js";import"./tooltipContext-C2fjZ1I_.js";import"./Symbols-Bzuwa3nx.js";import"./symbol-CKJBqgZX.js";import"./ActiveShapeUtils-bnqNfNJQ.js";import"./ErrorBarContext-D1Cyx5De.js";import"./SetGraphicalItem-DklTBJsI.js";import"./useEffectiveDataKey-CBAo8wpW.js";import"./CSSTransitionAnimate-Q38SrjcT.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DIL2ivGg.js";import"./Rectangle-CF7WMIgy.js";import"./Sector-jTulo7BE.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
