import{R as r}from"./iframe-waYstEXg.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-1uOcITDx.js";import{C as d}from"./CartesianGrid-COal0mbD.js";import{X as c}from"./XAxis-C6EQQslI.js";import{Y as y}from"./YAxis-D8rOr60v.js";import{S as h}from"./Scatter-Cfw5gGy2.js";import{E as e}from"./ErrorBar-DYesHUA_.js";import{T as u}from"./Tooltip-BnxjOjYc.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B1cRRYq5.js";import"./zIndexSlice-Cg7RkfjY.js";import"./resolveDefaultProps-DGtBEcc2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BQbhknH3.js";import"./index-B4b51wDW.js";import"./index-Be8TkfKk.js";import"./axisSelectors-EtV1gDv4.js";import"./polarAxisSelectors-dFKw_FJs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DSYReN4Z.js";import"./index-CITzaAdH.js";import"./renderedTicksSlice-DBLOL_G6.js";import"./index-D48AMY0a.js";import"./fillDefinitions-z8Qkkta7.js";import"./CartesianChart-Do2D8CEs.js";import"./chartDataContext-BG2tlQEF.js";import"./CategoricalChart-Bu5QJiZ2.js";import"./CartesianAxis-Cv4OadU-.js";import"./tags-1ets24TJ.js";import"./Layer-kSCIXuZ-.js";import"./Text-CAO28t_v.js";import"./ZIndexLayer-fcorl5lK.js";import"./Label-hZTMP7Mq.js";import"./types-Cx17Dba3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CHyEIxDG.js";import"./activeStyles-BYEnSOKt.js";import"./useAnimationId-DeOBBF48.js";import"./Curve-BwrDRDHF.js";import"./step-BK_psWeP.js";import"./path-BBMZd4YL.js";import"./tooltipContext-5hr_XdHn.js";import"./Symbols-darAED-G.js";import"./symbol-XwuXsJx8.js";import"./ActiveShapeUtils-CO0Xit8Z.js";import"./ErrorBarContext-BZiLkHlI.js";import"./SetGraphicalItem-CaKiSH4X.js";import"./useEffectiveDataKey-BIU0XAep.js";import"./CSSTransitionAnimate-DVoP946E.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cew02I3G.js";import"./Rectangle-BxE75Jxd.js";import"./Sector-BuS_WhuI.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
