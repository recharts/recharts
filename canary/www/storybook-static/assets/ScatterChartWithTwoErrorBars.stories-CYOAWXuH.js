import{R as r}from"./iframe-CtulUv4G.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-CfQZ28ng.js";import{C as d}from"./CartesianGrid-Bn_I627z.js";import{X as c}from"./XAxis-QnfNhTI9.js";import{Y as y}from"./YAxis-BaIfLMu_.js";import{S as h}from"./Scatter-BC6g9Cwg.js";import{E as e}from"./ErrorBar-D7O_Gprz.js";import{T as u}from"./Tooltip-BuKtQO_I.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DL0-5uqz.js";import"./zIndexSlice-ZsWtqoy6.js";import"./resolveDefaultProps-BprNLFZP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bk7BLiIJ.js";import"./index-hWhLFGUV.js";import"./index-C0GMTYyz.js";import"./axisSelectors-BiPiF0XT.js";import"./polarAxisSelectors-DpugXGbb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DDey-cEE.js";import"./index-BFtSMnI2.js";import"./renderedTicksSlice-BaVZ0Bh5.js";import"./index-BHvYEmga.js";import"./fillDefinitions-Cvxtk0yS.js";import"./CartesianChart-ov2yrkbv.js";import"./chartDataContext-Bk-_kNER.js";import"./CategoricalChart-CZreooen.js";import"./CartesianAxis-Emz91ozw.js";import"./tags-1ets24TJ.js";import"./Layer-DCKx1UVE.js";import"./Text-DN2TpXJi.js";import"./ZIndexLayer-DBXbtuOb.js";import"./Label-BmZxcZn9.js";import"./types-BmC3RI_j.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-Gwnus6bL.js";import"./tooltipContext-BA-A-YrL.js";import"./Curve-yBsx1U83.js";import"./step-DjmWGuCp.js";import"./path-BBMZd4YL.js";import"./Symbols-BZ1RoDQ3.js";import"./symbol-qOVMjO4X.js";import"./ActiveShapeUtils-BN1Z-zyX.js";import"./ErrorBarContext-BI2mZnob.js";import"./activeStyles-Ck9dFP2A.js";import"./useAnimationId-CxVGMR2Z.js";import"./SetGraphicalItem-BrMCrePp.js";import"./useEffectiveDataKey-IVs5Qbs2.js";import"./CSSTransitionAnimate-CX02JUY0.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DUBc7Foy.js";import"./Rectangle-DhWoM_BR.js";import"./Sector-BZ5sPSWB.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
