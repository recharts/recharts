import{R as t}from"./iframe-CPvxloKG.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B7pXQHo9.js";import{R as l}from"./zIndexSlice-ByjB8jSj.js";import{C as x}from"./ComposedChart-Ch7c-5L2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B0gbu14A.js";import{L as a}from"./Line-Cx_oNRMh.js";import{X as c}from"./XAxis-Bu78uszS.js";import{T as g}from"./Tooltip-D6Ymbj-v.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CX--t6wj.js";import"./get-DkFe6FfX.js";import"./Label-DX_dgRrz.js";import"./Text-CO5K6Qk9.js";import"./ZIndexLayer-DKLpy8s2.js";import"./index-BMBjg64P.js";import"./index-CcGUBG9N.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-u_s62_-G.js";import"./redux-toolkit.esm-BPfGM0UO.js";import"./zoomAnimationRegistry-Jgzp-3W-.js";import"./renderedTicksSlice-DG4Ub93x.js";import"./index-Cy3yz5-h.js";import"./index-WCO87muc.js";import"./axisSelectors-BpgMU7gT.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-C9jEP-ZJ.js";import"./tags-1ets24TJ.js";import"./Layer-D7t6myoG.js";import"./types-BoNRr0Gt.js";import"./getTicks-CyXwXNac.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DxZ6nUDc.js";import"./index-1BijX_WV.js";import"./fillDefinitions-upGl5Hwb.js";import"./CartesianChart-Cj66w-MQ.js";import"./chartDataContext-DSwiNLHn.js";import"./CategoricalChart-XY4ZGoR7.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CElVtopo.js";import"./Rectangle-C_UsxsLz.js";import"./useAnimationId-lwBtZNzD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DJTGawMb.js";import"./tooltipContext-DCYPnFiy.js";import"./ErrorBarContext-MrE16R4a.js";import"./activeRowSelectors-CDMr00vq.js";import"./activeStyles-DMMPTXcZ.js";import"./SetGraphicalItem-9U5XtdQh.js";import"./getZIndexFromUnknown-BUG0VYuz.js";import"./useEffectiveDataKey-BNZdDgw1.js";import"./Curve-C6eu-7xN.js";import"./step-CCM410MA.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CMj5sExT.js";import"./Dot-BjdluiIL.js";import"./Symbols-CfddKfo7.js";import"./symbol-9H2w6PeS.js";import"./useIsDotOffScreen-C2IjsVvz.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Z0KYIBFf.js";import"./Sector-CALUNnoV.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
