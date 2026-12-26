import{R as t}from"./iframe-D_xwhJzd.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BlylEHsc.js";import{R as l}from"./zIndexSlice-Ml2sXxYI.js";import{C as x}from"./ComposedChart-OBEogDZe.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C7F6QBE9.js";import{L as a}from"./Line-CdifuSf3.js";import{X as c}from"./XAxis-DJ2j8wc6.js";import{T as g}from"./Tooltip-Bekl1Uu3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cy1AR6N7.js";import"./get-DkFe6FfX.js";import"./Label-BrUGeWUJ.js";import"./Text-DhsVUAgr.js";import"./ZIndexLayer-Dtr-4hTx.js";import"./index-DF7njhfL.js";import"./index-ChbpWzcJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DLEEf3Ov.js";import"./redux-toolkit.esm-zjbI3I_d.js";import"./axisSelectors-DBQKGx0e.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BTIV8mMa.js";import"./tags-1ets24TJ.js";import"./Layer-CqN2o7Ll.js";import"./types-BLT8LD7A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-A4YODRGJ.js";import"./index-CJO0VnDb.js";import"./index-4guEvfL3.js";import"./RechartsWrapper-Xb-iTo0V.js";import"./index-D83UqydG.js";import"./fillDefinitions-CfL5MHbr.js";import"./CartesianChart-CLqxz7cY.js";import"./chartDataContext-2rYW_uzN.js";import"./CategoricalChart-CBiA3Cr0.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-WEzBXRAe.js";import"./Rectangle-DnWrhP4F.js";import"./useAnimationId-CgLdiVlg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPkJ6ndH.js";import"./tooltipContext-C5LmOhXF.js";import"./ErrorBarContext-Dg7Uvc1r.js";import"./activeRowSelectors-C-lw6zt6.js";import"./activeStyles-CvmS7B6P.js";import"./SetGraphicalItem-C3UNZxN3.js";import"./getZIndexFromUnknown-CLJO1C9B.js";import"./useEffectiveDataKey-Ducxumi9.js";import"./zoomAnimationRegistry-CtgwYyWb.js";import"./Curve-uWLH52dE.js";import"./step-B56NuEQy.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CUvGEfw5.js";import"./Dot-D2hES-7K.js";import"./Symbols-B_8xAZov.js";import"./symbol-CCgNOUat.js";import"./useIsDotOffScreen-CfOG-BJ4.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CksKmlLx.js";import"./Sector-D_mAt2Ui.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
