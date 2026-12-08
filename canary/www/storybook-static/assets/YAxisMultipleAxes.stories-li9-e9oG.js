import{R as t}from"./iframe-BCcMQ2ut.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BP5MsehX.js";import{R as l}from"./zIndexSlice-CKP2AXoK.js";import{C as x}from"./ComposedChart-CVCHlkbU.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DZ8DpcA3.js";import{L as a}from"./Line-C7Gm9XiX.js";import{X as c}from"./XAxis-oGEqo4VR.js";import{T as g}from"./Tooltip-CDNEWTLQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-s5EMRamN.js";import"./get-cmkoey9f.js";import"./Label-BvBllC7r.js";import"./Text-BknqEn0V.js";import"./ZIndexLayer-Rtkmg0Yb.js";import"./index-9hBEY6iv.js";import"./index-DRTutiaT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DsIGwpU6.js";import"./redux-toolkit.esm-XvsCHANl.js";import"./axisSelectors-DO8mbJ09.js";import"./diverging-DBPR8cjJ.js";import"./CartesianAxis-CHl4tfY-.js";import"./Layer-M6kMUG6w.js";import"./types-DNmG5TS0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C3LtPu6t.js";import"./index-BRHeiuaX.js";import"./index-BnCsjHGj.js";import"./RechartsWrapper-D3D9jvoV.js";import"./index-C_htcEGH.js";import"./fillDefinitions-DGSfGEXn.js";import"./CartesianChart-iSHm5RHX.js";import"./chartDataContext-D9ShQNMg.js";import"./CategoricalChart-C8PvlCxG.js";import"./dataEntryStyles-DfMS6ADY.js";import"./Rectangle-DQxg9vA4.js";import"./useAnimationId-CKCGrFC0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-3KB1XQzG.js";import"./tooltipContext-CB6iTbjd.js";import"./ErrorBarContext-DQd0vqSi.js";import"./activeStyles-DySUV1cl.js";import"./SetGraphicalItem-BqtR8YcA.js";import"./getZIndexFromUnknown-t7mTLH2v.js";import"./useEffectiveDataKey-CeHVfck6.js";import"./useZoomAwareAnimation-W4jMN9uI.js";import"./omit-95wIPC_j.js";import"./isArguments-Chy6z13Y.js";import"./getRadiusAndStrokeWidthFromDot-B6RfUOYP.js";import"./Curve-BTkmkjs0.js";import"./step-C6lGbn7f.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CZ3Hx9SF.js";import"./Dot-DS0Jq7c1.js";import"./Symbols-BhOxj5Y_.js";import"./symbol-CoO-47gu.js";import"./getUniqPayload-A5ePTigu.js";import"./uniqBy-Dx9jKnv0.js";import"./iteratee-CLKV9pXg.js";import"./Cross-vZSRIk2q.js";import"./Sector-AG1oSqdY.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
