import{R as r}from"./iframe-CwsNxmqp.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-DLJRaQuQ.js";import{C as d}from"./CartesianGrid-DSYA_SjM.js";import{X as c}from"./XAxis-kKshXMy2.js";import{Y as y}from"./YAxis-DhwDMNAF.js";import{S as h}from"./Scatter-D8MJjIqz.js";import{E as e}from"./ErrorBar-eV6KGvFq.js";import{T as u}from"./Tooltip-BFMwN2Vy.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DJ0P2tTj.js";import"./zIndexSlice-Bet5-533.js";import"./resolveDefaultProps-BEGYkCFm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CSX9O_lf.js";import"./index-CW9TbRYx.js";import"./index-DCwtMkIS.js";import"./axisSelectors-Bu-3ZX6A.js";import"./polarAxisSelectors-D_4dMlMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DUGRH3z5.js";import"./index-DnvgSXjb.js";import"./renderedTicksSlice-D9foTX8b.js";import"./index-CCwEp19N.js";import"./fillDefinitions-BdDgrdoh.js";import"./CartesianChart-CUWXOcvB.js";import"./chartDataContext-qPuo3vAH.js";import"./CategoricalChart-BXXl57wF.js";import"./CartesianAxis-Do7B4yow.js";import"./tags-1ets24TJ.js";import"./Layer-Bg0vYxu6.js";import"./Text-DGU9orW5.js";import"./ZIndexLayer-Dy_CANhi.js";import"./Label-DMOA6Iyl.js";import"./types-D6UJqyje.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-z69TdEBw.js";import"./tooltipContext-B-u05z0A.js";import"./Curve-DWqCfJ8H.js";import"./step-BZ3SiQKt.js";import"./path-BBMZd4YL.js";import"./Symbols-CqTf_PmT.js";import"./symbol-XPWVkGlk.js";import"./ActiveShapeUtils-Rw7S46wD.js";import"./ErrorBarContext-CXxAPTUO.js";import"./activeStyles-C1bgIfGu.js";import"./useAnimationId-B4HEqzid.js";import"./SetGraphicalItem-DaKZDFzT.js";import"./useEffectiveDataKey-D4zvs68Z.js";import"./CSSTransitionAnimate-Cy30twJH.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-mqDenWkb.js";import"./Rectangle-Ocv3yJmM.js";import"./Sector-TrTkAVq1.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
