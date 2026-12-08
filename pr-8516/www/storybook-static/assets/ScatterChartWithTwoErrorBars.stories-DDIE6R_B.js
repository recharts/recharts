import{R as r}from"./iframe-DuznBmXJ.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-Db-K8Jf-.js";import{C as d}from"./CartesianGrid-CV1qAhe7.js";import{X as c}from"./XAxis-B4EWql2F.js";import{Y as y}from"./YAxis-CelIgwHj.js";import{S as h}from"./Scatter-mZ5ewWAj.js";import{E as e}from"./ErrorBar-BCIwAecj.js";import{T as u}from"./Tooltip-gSKNzMWI.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C3GwGo3I.js";import"./zIndexSlice-B-VWaANw.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./axisSelectors-budk_OOT.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bt6_Dju8.js";import"./index-4KvPY20m.js";import"./index-DCq1LPDV.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./CartesianAxis-DPUPk0N8.js";import"./Layer-CzUgFq5Z.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./Label-ReAE7ceX.js";import"./types-DFQDuy-C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DuJMscG2.js";import"./activeStyles-Dn_EGORr.js";import"./useAnimationId-BTUCrktk.js";import"./Curve-C6NOWXmM.js";import"./step-D_-2enQl.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CHHR9OvI.js";import"./Symbols-DwBLtkmY.js";import"./symbol-3pC7BsIl.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./ErrorBarContext-u4EHRW61.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./useEffectiveDataKey-CRNkNcSV.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./CSSTransitionAnimate-DSW-VGlG.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Bd8t25fp.js";import"./uniqBy-CjNYg6hB.js";import"./iteratee-DabBRMdD.js";import"./isArguments-DjVbbG0R.js";import"./Cross-BeJic1S1.js";import"./Rectangle-BCD9hKLu.js";import"./Sector-DCZnd1f4.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
