import{R as r}from"./iframe-C4D6umSF.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-Dp_WiLpp.js";import{C as d}from"./CartesianGrid-CwLgII8t.js";import{X as c}from"./XAxis-MPWl1vSQ.js";import{Y as y}from"./YAxis-Bl_AS_p_.js";import{S as h}from"./Scatter-BrvgVHuX.js";import{E as e}from"./ErrorBar-D_HImk3o.js";import{T as u}from"./Tooltip-Bvj8zpd0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B1obIGPp.js";import"./zIndexSlice-Dpj3K3HG.js";import"./resolveDefaultProps-cIEmhIQb.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CqWKusGE.js";import"./index-CYoiTywk.js";import"./index-C7EuyErn.js";import"./axisSelectors-Bam__OHV.js";import"./polarAxisSelectors-_sGPMHw3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DvJhDwDo.js";import"./index-UDZfCN6h.js";import"./renderedTicksSlice-CSnBOxk2.js";import"./index-B9uxeUv0.js";import"./fillDefinitions-WqcpO2TD.js";import"./CartesianChart-Cksh85bV.js";import"./chartDataContext-CcnnyqKA.js";import"./CategoricalChart-DpcllboN.js";import"./CartesianAxis-BXLBBvab.js";import"./tags-1ets24TJ.js";import"./Layer-ByaqoHUO.js";import"./Text-nm5T_-yg.js";import"./ZIndexLayer-i9bkRWfC.js";import"./Label-B1xJ3MOM.js";import"./types-CuJ7im-L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-YJ6Zm2kX.js";import"./tooltipContext-BBDTPibe.js";import"./Curve-C8c2hDC9.js";import"./step-BKAWmPiv.js";import"./path-BBMZd4YL.js";import"./Symbols-CfKfHV_f.js";import"./symbol-BWlGUZZ5.js";import"./ActiveShapeUtils-Bc6lPwbf.js";import"./ErrorBarContext-DRq3ujak.js";import"./activeStyles-XiuUxhqZ.js";import"./useAnimationId-ldqBvHFm.js";import"./SetGraphicalItem-BRkUZ6Tq.js";import"./useEffectiveDataKey-4x01fZIe.js";import"./CSSTransitionAnimate-CPOR2VlN.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B-rI4eUF.js";import"./Rectangle-Vdf1HexM.js";import"./Sector-ByaywHJC.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
