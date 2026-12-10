import{R as r}from"./iframe-DdNTVySf.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-CER_3iUG.js";import{C as d}from"./CartesianGrid-C53sZhb4.js";import{X as c}from"./XAxis-CC_E6ZTb.js";import{Y as y}from"./YAxis-CCONlRzD.js";import{S as h}from"./Scatter-Bcs-Nb_4.js";import{E as e}from"./ErrorBar-CQemur-0.js";import{T as u}from"./Tooltip-B0psVfuU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DDcnYx5T.js";import"./zIndexSlice-B75EmlFU.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./axisSelectors-DWS6TQ7j.js";import"./polarAxisSelectors-nyF1VozD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnapfXhe.js";import"./index-Bg9H7kj0.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./Layer-CJYG2dm4.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./Label-dP-Z6EDH.js";import"./types--KO_cG4f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CWGipcp_.js";import"./activeStyles-Be80dC9R.js";import"./useAnimationId-CWtjqqtC.js";import"./Curve-RGQkZn57.js";import"./step-NhWkRdQk.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BvCm3nx9.js";import"./Symbols-DHwQ53Sh.js";import"./symbol-XaAd_tJ6.js";import"./ActiveShapeUtils-C87CFS_M.js";import"./ErrorBarContext-DJ8t2Fpn.js";import"./SetGraphicalItem-BEN8N4-p.js";import"./useEffectiveDataKey-BhwIma1g.js";import"./CSSTransitionAnimate-iLYQY09r.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CYjcjyTo.js";import"./Rectangle-CjQqSfqD.js";import"./Sector-DI-WaOVv.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
