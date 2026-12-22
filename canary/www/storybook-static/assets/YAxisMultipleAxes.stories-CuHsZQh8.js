import{R as t}from"./iframe-YRojpZqR.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-zW7gn8JR.js";import{R as l}from"./zIndexSlice-C20P4L2e.js";import{C as x}from"./ComposedChart-CIRaA4kK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C0T0Fun6.js";import{L as a}from"./Line-Nf7xxrs-.js";import{X as c}from"./XAxis-DI0j-jOY.js";import{T as g}from"./Tooltip-Ci5jKg7K.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-62OOc4tm.js";import"./get-DkFe6FfX.js";import"./Label-DiiYbg1x.js";import"./Text-Cm_kI-Yz.js";import"./ZIndexLayer-Cb1Gwljt.js";import"./index-LE_G74Dm.js";import"./index-DMtkOqsZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BB7oyKCT.js";import"./redux-toolkit.esm-DbPOJJUV.js";import"./axisSelectors-DV1nqNCS.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D8D1leHC.js";import"./tags-1ets24TJ.js";import"./Layer-Ddt4mTvE.js";import"./types-B9Giey3p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cq7MKuhQ.js";import"./index-DzwK9z8g.js";import"./index-C1EpU2z9.js";import"./RechartsWrapper-D6B26lYu.js";import"./index-BzNY-Tqq.js";import"./fillDefinitions-CCPPDIrh.js";import"./CartesianChart-DnGBX6H5.js";import"./chartDataContext-CU9qSJKX.js";import"./CategoricalChart-Cu4HRQIR.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D8J8GxMT.js";import"./Rectangle-A3JtGdaI.js";import"./useAnimationId-lGFMVgfQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DADG7K7-.js";import"./tooltipContext-4hZiDydB.js";import"./ErrorBarContext-CjDlL4FN.js";import"./activeStyles-sHrhIgSt.js";import"./SetGraphicalItem-Blmfronm.js";import"./getZIndexFromUnknown-D6pjvrt8.js";import"./useEffectiveDataKey-Ce-kydxo.js";import"./getMaxDotSize-Ch50YSux.js";import"./Curve-CA622VxQ.js";import"./step-D5MSHlQh.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BFpWsmfj.js";import"./Dot-CTR8QQIE.js";import"./Symbols-PTLpi4vb.js";import"./symbol-C1oZW_6V.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DaKwoUnN.js";import"./Sector-D-NxMSep.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
