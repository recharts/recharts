import{R as r}from"./iframe-raGBzh-L.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-DZeHzGK9.js";import{C as d}from"./CartesianGrid-CtZtJ5mg.js";import{X as c}from"./XAxis-BZFED1oo.js";import{Y as y}from"./YAxis-DfkVrK7k.js";import{S as h}from"./Scatter-__W62cJO.js";import{E as e}from"./ErrorBar-BoyOqL96.js";import{T as u}from"./Tooltip-CpiN5JVd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BfN99Ne3.js";import"./zIndexSlice-C0oaDPL-.js";import"./resolveDefaultProps-CVI0auT5.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DJTslpoD.js";import"./index-C1uzBziJ.js";import"./index-DggPupuN.js";import"./axisSelectors-DgwfZSvj.js";import"./polarAxisSelectors-CIUYHwbg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-S8zE0voS.js";import"./index-Dd6bDk-r.js";import"./index-DIbkuxWc.js";import"./renderedTicksSlice-BZWDYysB.js";import"./index-C6A7vynH.js";import"./fillDefinitions-C3F18-Zf.js";import"./CartesianChart-N4ReBtJN.js";import"./chartDataContext-CAtQJpk9.js";import"./CategoricalChart-B6XOMJ4S.js";import"./CartesianAxis-0gY6JpUI.js";import"./Layer-B6WQLcpY.js";import"./Text-DBKGdk38.js";import"./ZIndexLayer-BIVVcqlG.js";import"./Label-DVeepFzi.js";import"./types-H3-f9occ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-pRq4IkFK.js";import"./activeStyles-BQ2lf2EC.js";import"./useAnimationId-CTAeaSkg.js";import"./Curve-5UjMjcEZ.js";import"./step-B4sZsFry.js";import"./path-BBMZd4YL.js";import"./tooltipContext-ChkVneNk.js";import"./Symbols-D7kgcaqk.js";import"./symbol-C0j4LRFR.js";import"./ActiveShapeUtils-DjHGBWEG.js";import"./ErrorBarContext-BskVPR9k.js";import"./SetGraphicalItem-ClJdS_Wd.js";import"./useEffectiveDataKey-CXEZsUzz.js";import"./useZoomAwareAnimation-DmMoi4P3.js";import"./CSSTransitionAnimate-BYPc8GHj.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-2gi9EDjI.js";import"./uniqBy-DENVXMl1.js";import"./iteratee-t89SGzvU.js";import"./isArguments-Mejp5OHE.js";import"./Cross-B9PgMH1a.js";import"./Rectangle-CpwWo2Br.js";import"./Sector-AhVUNzAw.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
