import{R as r}from"./iframe-BCcMQ2ut.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-HTcgXULW.js";import{C as d}from"./CartesianGrid-CCg9M6JK.js";import{X as c}from"./XAxis-oGEqo4VR.js";import{Y as y}from"./YAxis-BP5MsehX.js";import{S as h}from"./Scatter-DoBEwfzI.js";import{E as e}from"./ErrorBar-CSLP-2ko.js";import{T as u}from"./Tooltip-CDNEWTLQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D3D9jvoV.js";import"./zIndexSlice-CKP2AXoK.js";import"./resolveDefaultProps-s5EMRamN.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-XvsCHANl.js";import"./index-9hBEY6iv.js";import"./index-DRTutiaT.js";import"./axisSelectors-DO8mbJ09.js";import"./polarAxisSelectors-DsIGwpU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBPR8cjJ.js";import"./index-BRHeiuaX.js";import"./index-BnCsjHGj.js";import"./renderedTicksSlice-C3LtPu6t.js";import"./index-C_htcEGH.js";import"./fillDefinitions-DGSfGEXn.js";import"./CartesianChart-iSHm5RHX.js";import"./chartDataContext-D9ShQNMg.js";import"./CategoricalChart-C8PvlCxG.js";import"./CartesianAxis-CHl4tfY-.js";import"./Layer-M6kMUG6w.js";import"./Text-BknqEn0V.js";import"./ZIndexLayer-Rtkmg0Yb.js";import"./Label-BvBllC7r.js";import"./types-DNmG5TS0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DfMS6ADY.js";import"./activeStyles-DySUV1cl.js";import"./useAnimationId-CKCGrFC0.js";import"./Curve-BTkmkjs0.js";import"./step-C6lGbn7f.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CB6iTbjd.js";import"./Symbols-BhOxj5Y_.js";import"./symbol-CoO-47gu.js";import"./ActiveShapeUtils-3KB1XQzG.js";import"./ErrorBarContext-DQd0vqSi.js";import"./SetGraphicalItem-BqtR8YcA.js";import"./useEffectiveDataKey-CeHVfck6.js";import"./useZoomAwareAnimation-W4jMN9uI.js";import"./CSSTransitionAnimate-DhhKaEVu.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-A5ePTigu.js";import"./uniqBy-Dx9jKnv0.js";import"./iteratee-CLKV9pXg.js";import"./isArguments-Chy6z13Y.js";import"./Cross-vZSRIk2q.js";import"./Rectangle-DQxg9vA4.js";import"./Sector-AG1oSqdY.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
