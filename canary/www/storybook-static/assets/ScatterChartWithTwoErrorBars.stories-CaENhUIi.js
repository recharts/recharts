import{R as r}from"./iframe-CR_mcCfX.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-Czg5nJdv.js";import{C as d}from"./CartesianGrid-BW949LS9.js";import{X as c}from"./XAxis-CFAagNe3.js";import{Y as y}from"./YAxis-C0s_3pLA.js";import{S as h}from"./Scatter-BWiuDUEz.js";import{E as e}from"./ErrorBar-DAzcF_Mr.js";import{T as u}from"./Tooltip-Bd_UQKcA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D3_sYcZy.js";import"./zIndexSlice-Dhwc0Z2w.js";import"./resolveDefaultProps-C671DHTY.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Chotl_Iu.js";import"./index-DUc49uKa.js";import"./index-CqntDMgy.js";import"./axisSelectors-CcjoELCa.js";import"./polarAxisSelectors-D60fwHvH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DU15QziJ.js";import"./index-DqjZ011Z.js";import"./index-DKvRy9jC.js";import"./renderedTicksSlice-DTnkwMNf.js";import"./index-CzVEv2px.js";import"./fillDefinitions-C1lR_GlI.js";import"./CartesianChart-BJLGOx_5.js";import"./chartDataContext-CfQarzpj.js";import"./CategoricalChart-3xpfRX9h.js";import"./CartesianAxis-BwLKRNBp.js";import"./Layer-CRIJ0DFL.js";import"./Text-KuYHcGmU.js";import"./ZIndexLayer-ClKWA6Le.js";import"./Label-CJboekBr.js";import"./types-CcYFXYXb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Dflowiem.js";import"./activeStyles-B8X_yZn6.js";import"./useAnimationId-BdxUM0ee.js";import"./Curve-Bo1E51NU.js";import"./step-OmlKUwtd.js";import"./path-BBMZd4YL.js";import"./tooltipContext-SH_UfU41.js";import"./Symbols-Bw1GCRX-.js";import"./symbol-7NLt7Jde.js";import"./ActiveShapeUtils-BC7IwFq7.js";import"./ErrorBarContext-B7_eABe4.js";import"./SetGraphicalItem-D2joIyjr.js";import"./useEffectiveDataKey-Ciy6JbEL.js";import"./useZoomAwareAnimation-BZUQw5PE.js";import"./CSSTransitionAnimate-_y6MajB-.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BpXkTL92.js";import"./uniqBy-HPRKW2FK.js";import"./iteratee-B9cWmnpE.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DY8WvE2g.js";import"./Rectangle-D9QMFB8I.js";import"./Sector-BmbqkIDa.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Sr as __namedExportsOrder,Ar as default};
