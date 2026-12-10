import{R as r}from"./iframe-BPOODgmz.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-BgZiqJ4S.js";import{C as d}from"./CartesianGrid-DLY10QWc.js";import{X as c}from"./XAxis-DEjPRR1-.js";import{Y as y}from"./YAxis-CrP2vB6S.js";import{S as h}from"./Scatter-CSKF_OAE.js";import{E as e}from"./ErrorBar-CLJU9Qrm.js";import{T as u}from"./Tooltip-B1GUXuDL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CRNjvPSG.js";import"./zIndexSlice-BlYt9eHn.js";import"./resolveDefaultProps-DgtMOLgs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-PtC5G1W2.js";import"./index-CvfDOQqi.js";import"./index-BG7qf0rN.js";import"./axisSelectors-HZ_H9aZJ.js";import"./polarAxisSelectors-BHoyvu3A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-JXsaBE65.js";import"./index-Bohx0_Gj.js";import"./renderedTicksSlice-9NmmlWYl.js";import"./index-CCpYP29O.js";import"./fillDefinitions-BkkzVkIJ.js";import"./CartesianChart-NijyUw9T.js";import"./chartDataContext-DCEmbElA.js";import"./CategoricalChart-Bp-QrdOv.js";import"./CartesianAxis-CT_tH4qL.js";import"./tags-1ets24TJ.js";import"./Layer-B_DbbFgu.js";import"./Text-BDg7HTaG.js";import"./ZIndexLayer-3ASnIYHI.js";import"./Label-RKE626_T.js";import"./types-D97O8a1d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-Se6dqWQx.js";import"./activeStyles-BInjQJAw.js";import"./useAnimationId-BsQT93zi.js";import"./Curve-CVP3CIMx.js";import"./step-DEOROrT5.js";import"./path-BBMZd4YL.js";import"./tooltipContext-B7KU8JIH.js";import"./Symbols-B0KwUFPV.js";import"./symbol-CicmnZtq.js";import"./ActiveShapeUtils-DcGWRvK0.js";import"./ErrorBarContext-183pUUqT.js";import"./SetGraphicalItem-SAXtzAhm.js";import"./useEffectiveDataKey-C2U8LwSW.js";import"./CSSTransitionAnimate-0pKyCuxP.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CcUBj9UC.js";import"./Rectangle-CCtlPLyq.js";import"./Sector-BiWPz2g6.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
