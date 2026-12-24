import{R as r}from"./iframe-Dg6jDXan.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-7ewp3Ncf.js";import{C as d}from"./CartesianGrid-DsbK8wi-.js";import{X as c}from"./XAxis-BYByEN5e.js";import{Y as y}from"./YAxis-SnvbA67J.js";import{S as h}from"./Scatter-Cjf0M0Mz.js";import{E as e}from"./ErrorBar-C88bNP-e.js";import{T as u}from"./Tooltip-DK7P2hP5.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DBcuN6nl.js";import"./zIndexSlice-Dchy3LlO.js";import"./resolveDefaultProps-DiBhyvLh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DKp3XMt9.js";import"./index-DZWARcSp.js";import"./index-OLu_TeLb.js";import"./axisSelectors-BoTG70FL.js";import"./polarAxisSelectors-DMTMVoww.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAlrI6WW.js";import"./index-CD-pxFnu.js";import"./renderedTicksSlice-u332FGgp.js";import"./index-Dl_II9Pm.js";import"./fillDefinitions-CH4CeHni.js";import"./CartesianChart-CYefhguQ.js";import"./chartDataContext-aa6uI1_V.js";import"./CategoricalChart-yCReE4hO.js";import"./CartesianAxis-C8RtgaQ8.js";import"./tags-1ets24TJ.js";import"./Layer-DkD5RcYD.js";import"./Text-X9fIhw2k.js";import"./ZIndexLayer-Cpxiyw6s.js";import"./Label-B4XoEwHh.js";import"./types-DTtZ5WE9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CBGrhyqd.js";import"./tooltipContext-BBwYqtMQ.js";import"./Curve-Duya9hoE.js";import"./step-0wkHnQ4d.js";import"./path-BBMZd4YL.js";import"./Symbols-CiBlb15K.js";import"./symbol-DWtr7AzD.js";import"./ActiveShapeUtils-GRDhgbrG.js";import"./ErrorBarContext-CskYbIRi.js";import"./activeStyles-Dh_ghKCD.js";import"./useAnimationId-Bu5tOqxC.js";import"./SetGraphicalItem-DcUchZJp.js";import"./useEffectiveDataKey-Gh39NDoc.js";import"./CSSTransitionAnimate-C2CvWU8z.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DsS9yREk.js";import"./Rectangle-N1t5iChx.js";import"./Sector-BCykeBX_.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
