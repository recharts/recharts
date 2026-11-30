import{R as t}from"./iframe-DCEFe9RD.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-i6QZatNN.js";import{R as l}from"./zIndexSlice-BTJnuKlh.js";import{C as x}from"./ComposedChart-CKh0S26y.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-lLP35vu-.js";import{L as a}from"./Line-Ddx2qC7x.js";import{X as c}from"./XAxis-Dh01aYO6.js";import{T as g}from"./Tooltip-B7vo3QN3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./Label-2yaQ3wf-.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./axisSelectors-ASFTPRoA.js";import"./diverging-C46jlwvg.js";import"./CartesianAxis-r3vUqIgQ.js";import"./Layer-B8xs5iP8.js";import"./types-B_wT6B8A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-Mq8agWn6.js";import"./index-CoBLRkhD.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-Bx6m789_.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./chartDataContext-DAWe3a3F.js";import"./CategoricalChart-JPwozMpJ.js";import"./dataEntryStyles-lOL7NVkJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BXz-FoHe.js";import"./useAnimationId-CIU2VcQU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DZCKH5FD.js";import"./tooltipContext-DtpQDrws.js";import"./ErrorBarContext-CZ9dHGO8.js";import"./activeStyles-DBmZ4PcW.js";import"./SetGraphicalItem-9--k9baN.js";import"./getZIndexFromUnknown-DbT3CFch.js";import"./useEffectiveDataKey-B-c66m59.js";import"./omit-CDzfth_j.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-Ca6Od5P0.js";import"./Curve-DqruI23d.js";import"./step--DuUXDhh.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dgmg1MDI.js";import"./Dot-BOjD-lCu.js";import"./Symbols-oKkoNcZl.js";import"./symbol-lgpNUWhc.js";import"./getUniqPayload-BFoXKcmg.js";import"./uniqBy-DI99KRwV.js";import"./iteratee-Bh9sbruO.js";import"./Cross-Dt15IIa5.js";import"./Sector-DC327ZBS.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
