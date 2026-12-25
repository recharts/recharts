import{R as t}from"./iframe-DNVIKvRV.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D2_MfbSv.js";import{R as l}from"./zIndexSlice-EGKKax6F.js";import{C as x}from"./ComposedChart-DR-JLFVR.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DRqpoKjq.js";import{L as a}from"./Line-BQ4JnC4O.js";import{X as c}from"./XAxis-Bls4w4fQ.js";import{T as g}from"./Tooltip-D3q6qndP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLKDVvrg.js";import"./get-DkFe6FfX.js";import"./Label-Dd8TjELc.js";import"./Text-ImmwMpcx.js";import"./ZIndexLayer-Akpva6c8.js";import"./index-BUiZeIds.js";import"./index-D1YPJHEp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJlVdb_3.js";import"./redux-toolkit.esm-Dbb46TLp.js";import"./axisSelectors-DY9OCNGL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DsAHcrfS.js";import"./tags-1ets24TJ.js";import"./Layer-R6JCKlsr.js";import"./types-BJ1EmATB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbVQCepV.js";import"./index-COHWr3iQ.js";import"./index-DX4PbeDL.js";import"./RechartsWrapper-CrOf8K3F.js";import"./index-Cz5wHV_f.js";import"./fillDefinitions-DkIBoTBk.js";import"./CartesianChart-BFkG_t-n.js";import"./chartDataContext-Bebyjb2Y.js";import"./CategoricalChart-eTscwbQm.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C_mWPzfY.js";import"./Rectangle-rXKUPuYE.js";import"./useAnimationId-DXkSVqdj.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BNzq39we.js";import"./tooltipContext-38u6rq6q.js";import"./ErrorBarContext-Btt-N7DT.js";import"./activeStyles-BQO_M73m.js";import"./SetGraphicalItem-CPcgKfVN.js";import"./getZIndexFromUnknown-BHLEw89-.js";import"./useEffectiveDataKey-CoFjAcli.js";import"./Curve-CH8hJ7Xe.js";import"./step-CqJ3eBrJ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DS0uORpL.js";import"./Dot-CHEBHaqF.js";import"./Symbols-BOVOTdY_.js";import"./symbol-C8bgm2wu.js";import"./useIsDotOffScreen-GydvIMPV.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CvD2DpIm.js";import"./Sector-Cn6rhVqP.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
