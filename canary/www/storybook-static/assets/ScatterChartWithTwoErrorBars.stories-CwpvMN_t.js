import{R as r}from"./iframe-BV3uPq3Z.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-Do3t7IYF.js";import{C as d}from"./CartesianGrid-xT9Vay_h.js";import{X as c}from"./XAxis-LupphGzb.js";import{Y as y}from"./YAxis-4L4OejKu.js";import{S as h}from"./Scatter-CQ_9yTMZ.js";import{E as e}from"./ErrorBar-zdNpK9VF.js";import{T as u}from"./Tooltip-DE_3idNy.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DdufEpzM.js";import"./zIndexSlice-DOGfxn9T.js";import"./resolveDefaultProps-1RM_cW0V.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-NLEvpZ5x.js";import"./index-Ch6ycLiO.js";import"./index-fewoIw0k.js";import"./axisSelectors-BlaCygCG.js";import"./polarAxisSelectors-DCU15e9B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BrHYtsGv.js";import"./index-D6OiTUF4.js";import"./index-BR_xgLs4.js";import"./renderedTicksSlice-DPJscTdZ.js";import"./index-q-WPP4U6.js";import"./fillDefinitions-DM11dGE_.js";import"./CartesianChart-DvW27bXR.js";import"./chartDataContext-DwguIrad.js";import"./CategoricalChart-BF4nUuRe.js";import"./CartesianAxis-BfZbT-m9.js";import"./Layer-v8FGsGER.js";import"./Text-CYeMfyDS.js";import"./ZIndexLayer-D6SPdl2O.js";import"./Label-Bcq65vzu.js";import"./types-NsiM-6Or.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BqnDYU2f.js";import"./activeStyles-BvqS5Nop.js";import"./useAnimationId-fyBAxvoZ.js";import"./Curve-BU66ntO1.js";import"./step-DE_Gk9il.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Dpl6JNLn.js";import"./Symbols-3xEX52FK.js";import"./symbol-DDfQQwEI.js";import"./ActiveShapeUtils-rQVSMS5d.js";import"./ErrorBarContext-CooD7JqB.js";import"./SetGraphicalItem-brin6YPv.js";import"./useEffectiveDataKey-CL8f3Iug.js";import"./useZoomAwareAnimation-BWn6OreW.js";import"./CSSTransitionAnimate-qb9TasQp.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BsJggR4O.js";import"./uniqBy-scdDexh5.js";import"./iteratee-DVFN373N.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DRAzooDd.js";import"./Rectangle-BWr6kj36.js";import"./Sector-C6KDl97W.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
