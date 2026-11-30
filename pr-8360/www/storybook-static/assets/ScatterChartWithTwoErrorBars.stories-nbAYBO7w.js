import{R as r}from"./iframe-GYZAJCjy.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-C1q6kd1K.js";import{C as d}from"./CartesianGrid-B9RXWm7F.js";import{X as c}from"./XAxis-BOeaPG5t.js";import{Y as y}from"./YAxis-EuzV_tlu.js";import{S as h}from"./Scatter-BNkD_dKN.js";import{E as e}from"./ErrorBar-Cxf0T_UD.js";import{T as u}from"./Tooltip-BT4Op-yU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D6F-pKT3.js";import"./zIndexSlice-DDeEH65x.js";import"./resolveDefaultProps-Da3htUaD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CaqhMuK-.js";import"./index-DcFHrK4-.js";import"./index-B5d7QCZw.js";import"./axisSelectors-CjIMkMgf.js";import"./polarAxisSelectors-DCuEXnVn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DzZrch9d.js";import"./index-z_xvl1ou.js";import"./index-BaTDhg2E.js";import"./renderedTicksSlice-D2Ai9ffz.js";import"./index-DMqPkb5S.js";import"./fillDefinitions-DwyPz51y.js";import"./CartesianChart-DEqAeNQg.js";import"./chartDataContext-Do1ABkEB.js";import"./CategoricalChart-C-IKlHWP.js";import"./CartesianAxis-nKuXAsUs.js";import"./Layer-CsDDUWYp.js";import"./Text-B2wC1jWO.js";import"./ZIndexLayer-wLN2oukr.js";import"./Label-BAOm-EDk.js";import"./types-YCGbzonA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-CsZidin6.js";import"./activeStyles-33gwe_Z5.js";import"./useAnimationId-qa-11czf.js";import"./Curve-CF-e25er.js";import"./step-BrY0Rjuk.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DBcU0rfl.js";import"./Symbols-vDOtDcIa.js";import"./symbol-DvcWT2rS.js";import"./ActiveShapeUtils-fJ-BFUfC.js";import"./ErrorBarContext-xjGj-KaR.js";import"./SetGraphicalItem-BPI2-Sl3.js";import"./useEffectiveDataKey-C0aDgsIF.js";import"./CSSTransitionAnimate-BMCidfAk.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Bwax-elH.js";import"./uniqBy-8elFJYRH.js";import"./iteratee-BQa7-7xu.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BhpovF18.js";import"./Rectangle-OOExaagw.js";import"./Sector-36nYvp1v.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
