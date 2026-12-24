import{R as t}from"./iframe-WHuGg4QS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-5fPQZa04.js";import{R as l}from"./zIndexSlice-D_tiV5-q.js";import{C as x}from"./ComposedChart-Bmzj4sDX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BBb5DKZB.js";import{L as a}from"./Line-CjmyGR72.js";import{X as c}from"./XAxis-BP9aWlR5.js";import{T as g}from"./Tooltip-B4vb_tj1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_XtR5Fr.js";import"./get-DkFe6FfX.js";import"./Label-5zU7Azc_.js";import"./Text-CSLmthBY.js";import"./ZIndexLayer-aR06lx_A.js";import"./index-DIgoQJns.js";import"./index-C_-PsupT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CsReARWv.js";import"./redux-toolkit.esm-BlbjF4vA.js";import"./axisSelectors-DR0ruiCM.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DSG24zdT.js";import"./tags-1ets24TJ.js";import"./Layer-wrJxqWuL.js";import"./types-Dbzjnqxx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B3f4i-om.js";import"./index-DchZkuYb.js";import"./index-tCeSwZ6b.js";import"./RechartsWrapper-66mheBVT.js";import"./index-Biqn7XbZ.js";import"./fillDefinitions-NNrE-bMk.js";import"./CartesianChart-DQ9Vbg-y.js";import"./chartDataContext-D9Re66ut.js";import"./CategoricalChart-C8vhlpJ5.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Y8LDjCDH.js";import"./Rectangle-CCk99vxU.js";import"./useAnimationId-CLVDFogi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DVaixMwW.js";import"./tooltipContext-Cqjo7rCl.js";import"./ErrorBarContext-Ba8M9mAz.js";import"./activeStyles-Ch2bUICg.js";import"./SetGraphicalItem-FS42cE3p.js";import"./getZIndexFromUnknown-CBxLsjwv.js";import"./useEffectiveDataKey-JsGbYMSw.js";import"./useIsDotOffScreen-DkzDFgzh.js";import"./Curve-BXxi5ige.js";import"./step-C0eLNTWA.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CpqEpX4d.js";import"./Dot-DASRVJFR.js";import"./Symbols-Cu2xwjUW.js";import"./symbol-B8H-kT6z.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C7qe1HP2.js";import"./Sector-n2ZjQHgP.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
