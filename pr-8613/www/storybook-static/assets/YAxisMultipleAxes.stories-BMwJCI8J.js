import{R as t}from"./iframe-BrwD7VL1.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DQR5-Dbl.js";import{R as l}from"./zIndexSlice-Dkz3RPra.js";import{C as x}from"./ComposedChart-DtLkBira.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BjVL0pTy.js";import{L as a}from"./Line-BuUSQb4n.js";import{X as c}from"./XAxis-TRmuG0in.js";import{T as g}from"./Tooltip-Djyvt9YK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyQuPILk.js";import"./get-DkFe6FfX.js";import"./Label-jUeoTtnK.js";import"./Text-fWyIcJ8J.js";import"./ZIndexLayer-BUugYgxK.js";import"./index-DIgbYwKr.js";import"./index-Bkqy16mo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BSYneAdR.js";import"./redux-toolkit.esm-BpJZFBiT.js";import"./axisSelectors-Cpa_5CxL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CNOlGigt.js";import"./tags-1ets24TJ.js";import"./Layer-BkVkphAn.js";import"./types-BJSyXHC3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D2ORdcs2.js";import"./index-i0ek6Yyo.js";import"./index-CR6mh7lb.js";import"./RechartsWrapper-DGJ02D2k.js";import"./index-Bc_IVlzG.js";import"./fillDefinitions-Cz8-52ry.js";import"./CartesianChart-BY6P6BiS.js";import"./chartDataContext-Cy89RyWe.js";import"./CategoricalChart-Ddt3TwNk.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CKgIBWNo.js";import"./Rectangle-C_Ypj2KO.js";import"./useAnimationId-CuQ2xbby.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CHHJ7zd6.js";import"./tooltipContext-Bvdta87j.js";import"./ErrorBarContext-JFTRC5eo.js";import"./activeStyles-ClpXEgh1.js";import"./SetGraphicalItem-C3mOrhy9.js";import"./getZIndexFromUnknown-TIggCPUs.js";import"./useEffectiveDataKey-l7mRhUz5.js";import"./useIsDotOffScreen-Bdsx52Ra.js";import"./Curve-CXDNW5oW.js";import"./step-N2IzkV0Q.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DlZC5pi-.js";import"./Dot-BZNVM0Hd.js";import"./Symbols-SOy5Sc-9.js";import"./symbol-DvCRCiu7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C6px_xcK.js";import"./Sector-BrSgOMeD.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
