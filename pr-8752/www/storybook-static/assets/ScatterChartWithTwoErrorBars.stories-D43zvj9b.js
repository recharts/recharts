import{R as r}from"./iframe-CyXca7uZ.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-BZ9oGdkn.js";import{C as d}from"./CartesianGrid-D8n4a-9p.js";import{X as c}from"./XAxis-Bp0dZpyz.js";import{Y as y}from"./YAxis-C9NwZBhp.js";import{S as h}from"./Scatter-JLwePTTT.js";import{E as e}from"./ErrorBar-DZIIFPZv.js";import{T as u}from"./Tooltip-BsdqXS0G.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DWaKDzz1.js";import"./zIndexSlice-cBNp_1Al.js";import"./resolveDefaultProps-oLZPiW0R.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHSXzuIJ.js";import"./index-DDW9Caoa.js";import"./index-1pt2_A0w.js";import"./axisSelectors-ZYxGY_UC.js";import"./polarAxisSelectors-dBEbGTcU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B7qC11tx.js";import"./index--RuheH4G.js";import"./renderedTicksSlice-BKpumRIA.js";import"./index-BN9vrIg3.js";import"./fillDefinitions-CeSRIWKA.js";import"./CartesianChart-CMSSiAQ5.js";import"./chartDataContext-zjdnhRJX.js";import"./CategoricalChart-Bh_Ie5Da.js";import"./CartesianAxis-C8TxjAoV.js";import"./tags-1ets24TJ.js";import"./Layer-DvQ9Ianf.js";import"./Text-G_1DxcV9.js";import"./ZIndexLayer-Bg3iQjMB.js";import"./Label-DPDfbe_w.js";import"./types-hWD8Lya1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CXgABA36.js";import"./tooltipContext-D_v6uMiB.js";import"./Curve-CQg2oLWp.js";import"./step-Co_krgXv.js";import"./path-BBMZd4YL.js";import"./Symbols-B6hJzkZp.js";import"./symbol-CfSL_ueN.js";import"./ActiveShapeUtils-CndXeXQ-.js";import"./ErrorBarContext-Djnm78PX.js";import"./activeStyles-OBIkZwuM.js";import"./useAnimationId-DaIufYW7.js";import"./SetGraphicalItem-ChpZiN84.js";import"./useEffectiveDataKey-Bu4lYF27.js";import"./CSSTransitionAnimate--fiRMcEY.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CG2boB2a.js";import"./Rectangle-C5cWcVAY.js";import"./Sector-8PuxcGKc.js";const Xr={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Yr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Yr as __namedExportsOrder,Xr as default};
