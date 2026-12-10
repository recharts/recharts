import{R as t}from"./iframe-DEas6fpS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CpP_0VCQ.js";import{R as l}from"./zIndexSlice-MWESn9F9.js";import{C as x}from"./ComposedChart-DIa4SVq8.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BYX3-kZb.js";import{L as a}from"./Line-BRCYlnSd.js";import{X as c}from"./XAxis-xQGCAZMi.js";import{T as g}from"./Tooltip-CLXMhqQC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-F8NpnDfT.js";import"./get-DkFe6FfX.js";import"./Label-CH3KyuvF.js";import"./Text-BeNLb5cx.js";import"./ZIndexLayer-ndpfW6su.js";import"./index-BLOJjINQ.js";import"./index-CRUbp58Y.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BgFespJI.js";import"./redux-toolkit.esm-CLvJL74a.js";import"./axisSelectors-NbZ0EkNE.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BiopOSfW.js";import"./tags-1ets24TJ.js";import"./Layer-CSqO-U2P.js";import"./types-BYe0rVIi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DEEW7Ay9.js";import"./index-C6GwJ24H.js";import"./index-8YEN9l83.js";import"./RechartsWrapper-JMLvsWU7.js";import"./index-BcSQZI0w.js";import"./fillDefinitions-DtE_sLjz.js";import"./CartesianChart-Bj8A3B_5.js";import"./chartDataContext-DXdFnmu9.js";import"./CategoricalChart-DOA4oiwv.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-E0swztJE.js";import"./Rectangle-DcGf56_K.js";import"./useAnimationId-BAJiujkJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BA4f5oTZ.js";import"./tooltipContext-sZt6ttyl.js";import"./ErrorBarContext-OQb7SVK3.js";import"./activeStyles-yW4FInR4.js";import"./SetGraphicalItem-BLCQsxdG.js";import"./getZIndexFromUnknown-DReKbN-M.js";import"./useEffectiveDataKey-9KXZzITw.js";import"./getRadiusAndStrokeWidthFromDot-C6zsxAyz.js";import"./Curve-DDMZ7kik.js";import"./step-3CULmV0h.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DHif6F6Q.js";import"./Dot-0GNSiwda.js";import"./Symbols-Gur_Howp.js";import"./symbol-C5vU9y1j.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CYaNOMtA.js";import"./Sector-C-MuFWDn.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
