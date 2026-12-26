import{R as r}from"./iframe-C_J7XnBE.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-BaxoKtGm.js";import{C as d}from"./CartesianGrid-DQz7Ya3K.js";import{X as c}from"./XAxis-Dgr-lQ8A.js";import{Y as y}from"./YAxis-B6NwUvD5.js";import{S as h}from"./Scatter-B-w3tFyK.js";import{E as e}from"./ErrorBar-CAjlIHJU.js";import{T as u}from"./Tooltip-DM4smdD8.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CqYxhCwe.js";import"./zIndexSlice-ByreKK3A.js";import"./resolveDefaultProps-BxXNlIcp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BVLz91Mr.js";import"./index-BCcP4THf.js";import"./index-Y3cvZYhP.js";import"./axisSelectors-BWuQbjYG.js";import"./polarAxisSelectors-CnmbRbS2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BGBcoE8z.js";import"./index-CYeH3who.js";import"./renderedTicksSlice-K-1X2j0f.js";import"./index-Z0q_YEAG.js";import"./fillDefinitions-dx86vhil.js";import"./CartesianChart-DbzXeVnr.js";import"./chartDataContext-BXAdyThn.js";import"./CategoricalChart-DaOZywDA.js";import"./CartesianAxis-gb3Q86Pn.js";import"./tags-1ets24TJ.js";import"./Layer-DRo_QJJQ.js";import"./Text-CGwrZlci.js";import"./ZIndexLayer-D8aSAKS1.js";import"./Label-CPvD7v5o.js";import"./types-ps1qSV4B.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-n-D8Cf0Q.js";import"./tooltipContext-BImSoRW5.js";import"./Curve-Bap_O9YQ.js";import"./step-XkKktcZr.js";import"./path-BBMZd4YL.js";import"./Symbols-DCD_lvgF.js";import"./symbol-C-wFPFxj.js";import"./ActiveShapeUtils-TYirxnrJ.js";import"./ErrorBarContext-bb6aMmGO.js";import"./activeStyles-C3mgvGmO.js";import"./useAnimationId-B4bjjAC2.js";import"./SetGraphicalItem-BXCAmgTJ.js";import"./useEffectiveDataKey-Bsd4PnGp.js";import"./CSSTransitionAnimate-DnlihEkj.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BZ3JdhuV.js";import"./Rectangle-D2xL0Rtc.js";import"./Sector-y-6Ny_76.js";const Xr={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Yr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
