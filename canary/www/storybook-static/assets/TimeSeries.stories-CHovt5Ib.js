import{R as e}from"./iframe-Cn0vt1m3.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-B5BiyGuM.js";import{R as h}from"./zIndexSlice-DZycfDml.js";import{C as g}from"./ComposedChart-BP06Wg4b.js";import{L as x}from"./Line-DXFZ6OHO.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Bm6u008Q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dUStidEe.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-BxP4Xmaa.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-COYrQXF9.js";import"./index-CusiHegt.js";import"./index-CeW_Gknz.js";import"./Layer-BLuxwF41.js";import"./Text-5cqgW5Nx.js";import"./ZIndexLayer-KExQuciy.js";import"./Label-DERbsxdd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DYEDFUf0.js";import"./types-DnHpXXGJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-lTq10NaO.js";import"./index-BIDRZzDc.js";import"./index-GHTaOY3Z.js";import"./axisSelectors-65H2gooO.js";import"./RechartsWrapper-gwNtRx_I.js";import"./index-Dp7ni2L9.js";import"./fillDefinitions-BEO1cjho.js";import"./CartesianChart-lCiuNe6I.js";import"./chartDataContext-Co5rFxFi.js";import"./CategoricalChart-ZBA_mHXT.js";import"./getRadiusAndStrokeWidthFromDot-lrdTY94e.js";import"./Curve-Cmb6QCEW.js";import"./step-Fu5OgL-J.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D30qqIiV.js";import"./dataEntryStyles-BOnsA8Kt.js";import"./ActivePoints-C-U4cHnH.js";import"./Dot-CZ_nk1gj.js";import"./activeStyles-BDo0woUc.js";import"./Symbols-BzbQ9c_7.js";import"./symbol-CQdnrPfH.js";import"./ErrorBarContext-CqUgqN4j.js";import"./SetGraphicalItem-BIGswzdD.js";import"./ActiveShapeUtils-DuakjDBC.js";import"./useEffectiveDataKey-D2ejUlrr.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CKRe4zUS.js";import"./Rectangle-XdFL1V4X.js";import"./util-Dxo8gN5i.js";import"./Sector-YrNPmW8r.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
