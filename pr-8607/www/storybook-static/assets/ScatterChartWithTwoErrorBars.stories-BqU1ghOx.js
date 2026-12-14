import{R as r}from"./iframe-CY4Z0_RA.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-CmYZTsbw.js";import{C as d}from"./CartesianGrid-BAGwuz3z.js";import{X as c}from"./XAxis-nE41Rm65.js";import{Y as y}from"./YAxis-DCfi-uu7.js";import{S as h}from"./Scatter-XRkJN59F.js";import{E as e}from"./ErrorBar-C_qh8pYj.js";import{T as u}from"./Tooltip-Bke3FCOl.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-zR0tgIma.js";import"./zIndexSlice-D2pY7E4H.js";import"./resolveDefaultProps-m--B45hE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C44__jzD.js";import"./index-Ej4RehL6.js";import"./index-DPYC6--v.js";import"./axisSelectors-l3Q36Ekl.js";import"./polarAxisSelectors-XDk_aKiL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DYvLCm7o.js";import"./index-DMG5AlQO.js";import"./renderedTicksSlice-CfEhw_RR.js";import"./index-CcMIWzN2.js";import"./fillDefinitions-D0U4cR6f.js";import"./CartesianChart-DKYMSPmI.js";import"./chartDataContext-BVaPhQzM.js";import"./CategoricalChart-DVYLVC76.js";import"./CartesianAxis-7L2NzYN4.js";import"./tags-1ets24TJ.js";import"./Layer-BDBljO_L.js";import"./Text-wKowEE15.js";import"./ZIndexLayer-D8ZHFKY5.js";import"./Label-RxhzHBvv.js";import"./types-D0q14qsf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-Bk06bQ8k.js";import"./activeStyles-Cf1_gtoE.js";import"./useAnimationId-BIYmaS9C.js";import"./Curve-yv-gADZY.js";import"./step-D5lM4aVV.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DXnSZTHe.js";import"./Symbols-DQmahrbq.js";import"./symbol-Dkof8Q0d.js";import"./ActiveShapeUtils-BiaOaI_n.js";import"./ErrorBarContext-DbONwNqj.js";import"./SetGraphicalItem-ToXDObS1.js";import"./useEffectiveDataKey-xMYXK2mz.js";import"./CSSTransitionAnimate-4VxVENGc.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BHsjmP7n.js";import"./Rectangle-ClGjJJNE.js";import"./Sector-BZgFt-Ag.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
